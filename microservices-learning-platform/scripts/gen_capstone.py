from helper import dump

def T(welcome, cmds):
    return {"welcome": welcome, "commands": [
        {"name": n, "description": n, "linux": l, "windows": w, "output": o} for n, l, w, o in cmds]}

def C(label, linux, windows):
    return {"label": label, "linux": linux, "windows": windows}

def F(path, lang, code):
    return {"path": path, "lang": lang, "code": code}

steps = [
 {"n": 1, "title": "Scaffold the repo and shared contracts",
  "explain": "One folder per service plus a contracts folder. The .proto file is the shared score for stock calls; every language generates stubs from it. Config examples hold no secrets.",
  "commands": [C("Create the layout", "mkdir -p services/{orders,payments,stock,notify,gateway} contracts config-repo k8s && cd shop",
                 "New-Item -ItemType Directory -Force -Path services\\orders,services\\payments,services\\stock,services\\notify,services\\gateway,contracts,config-repo,k8s | Out-Null; cd shop")],
  "files": [
   F("contracts/shop.proto", "proto", 'syntax = "proto3";\npackage shop.v1;\n\nservice StockService {\n  rpc Reserve(ReserveReq) returns (ReserveRes);\n}\nmessage ReserveReq { string order_id = 1; string sku = 2; int32 qty = 3; }\nmessage ReserveRes { bool ok = 1; string reason = 2; }\n'),
   F("README.md", "text", "# Shop services\n\nPolyglot capstone: Java orders and payments, Go stock, Node notify, one gateway.\nRun locally with Podman Compose. Deploy the same images to Kubernetes.\nSee k8s/ for manifests. Secrets come from environment variables only.\n"),
  ],
  "terminal": T("Create the layout in the simulator.", [
   ("Make service folders", "mkdir -p services/orders services/stock contracts", "New-Item -ItemType Directory -Force services\\orders,services\\stock,contracts | Out-Null", "(folders created)"),
   ("Generate stubs", "protoc -I contracts --go_out=. --java_out=. shop.proto", "protoc -I contracts --go_out=. --java_out=. shop.proto", "stubs written for Go and Java"),
  ])},
 {"n": 2, "title": "Orders service (Java, PostgreSQL, outbox)",
  "explain": "Orders owns the order aggregate in PostgreSQL. The place operation writes the order and its outbox event in one transaction, then returns PENDING. Payment confirmation arrives later as an event.",
  "commands": [C("Build the orders image", "podman build -t localhost/orders:1.0 services/orders", "podman build -t localhost/orders:1.0 services\\orders")],
  "files": [
   F("services/orders/schema.sql", "sql", "create table orders (\n  id bigint primary key,\n  customer_id bigint not null,\n  status text not null check (status in ('PENDING','PAID','CANCELLED')),\n  total_cents bigint not null check (total_cents >= 0)\n);\ncreate table outbox (\n  event_id text primary key,\n  aggregate_id bigint not null,\n  type text not null,\n  payload jsonb not null,\n  sent_at timestamptz\n);\n"),
   F("services/orders/OrderService.java", "java", "// Place an order: data and event commit together (outbox pattern).\n@Transactional\npublic Order place(PlaceOrder cmd, String idempotencyKey) {\n    return orders.findByKey(idempotencyKey).orElseGet(() -> {\n        Order saved = orders.save(Order.pending(cmd));\n        outbox.insert(OutboxRow.of(\n            new OrderPlaced(saved.id(), saved.totalCents())));\n        return saved;\n    });\n}\n"),
   F("services/orders/Containerfile", "text", "FROM docker.io/library/eclipse-temurin:21-jre\nWORKDIR /app\nCOPY target/orders.jar app.jar\nUSER 1000\nEXPOSE 8080\nENTRYPOINT [\"java\", \"-jar\", \"app.jar\"]\n"),
  ],
  "terminal": T("Build the orders image in the simulator.", [
   ("Build image", "podman build -t localhost/orders:1.0 services/orders", "podman build -t localhost/orders:1.0 services\\orders", "Successfully tagged localhost/orders:1.0"),
   ("Create tables", "psql -f services/orders/schema.sql", "psql -f services/orders/schema.sql", "CREATE TABLE\nCREATE TABLE"),
  ])},
 {"n": 3, "title": "Stock service (Go, Redis counts, gRPC Reserve)",
  "explain": "Stock owns counts. Reserve runs over gRPC from the generated stub. Counts live in Redis hashes for speed, with a Postgres snapshot job as the durable record. Reserve is idempotent via the outbox event id it records.",
  "commands": [C("Build the stock image", "podman build -t localhost/stock:1.0 services/stock", "podman build -t localhost/stock:1.0 services\\stock")],
  "files": [
   F("services/stock/main.go", "go", "package main\n\n// Reserve: idempotent stock hold for one order.\nfunc (s *Server) Reserve(req *shopv1.ReserveReq) (*shopv1.ReserveRes, error) {\n    if s.Seen(req.OrderId) { // redelivery after a crash: answer, do not double-hold\n        return &shopv1.ReserveRes{Ok: true}, nil\n    }\n    ok := s.Redis.HIncrBy(\"stock:\"+req.Sku, \"available\", -int64(req.Qty))\n    if ok < 0 {\n        s.Redis.HIncrBy(\"stock:\"+req.Sku, \"available\", int64(req.Qty)) // undo\n        return &shopv1.ReserveRes{Ok: false, Reason: \"insufficient stock\"}, nil\n    }\n    s.MarkSeen(req.OrderId)\n    return &shopv1.ReserveRes{Ok: true}, nil\n}\n"),
   F("services/stock/Containerfile", "text", "FROM docker.io/library/golang:1.22-alpine AS build\nWORKDIR /src\nCOPY . .\nRUN go build -o stock .\nFROM docker.io/library/alpine:3.20\nCOPY --from=build /src/stock /stock\nUSER 1000\nEXPOSE 50051\nENTRYPOINT [\"/stock\"]\n"),
  ],
  "terminal": T("Build and probe stock in the simulator.", [
   ("Build image", "podman build -t localhost/stock:1.0 services/stock", "podman build -t localhost/stock:1.0 services\\stock", "Successfully tagged localhost/stock:1.0"),
   ("Reserve over gRPC", "grpcurl -plaintext localhost:50051 shop.v1.StockService/Reserve -d '{\"order_id\":\"42\",\"sku\":\"mug-blue\",\"qty\":2}'", "grpcurl -plaintext localhost:50051 shop.v1.StockService/Reserve -d '{\"order_id\":\"42\",\"sku\":\"mug-blue\",\"qty\":2}'", "{\"ok\":true}"),
  ])},
 {"n": 4, "title": "Payments service (Java, idempotency key, saga step)",
  "explain": "Payments consumes OrderPlaced, charges the provider with an idempotency key derived from the order id, and publishes PaymentTaken or PaymentFailed. Retries and redeliveries reuse the key, so the customer is charged once.",
  "commands": [C("Build the payments image", "podman build -t localhost/payments:1.0 services/payments", "podman build -t localhost/payments:1.0 services\\payments")],
  "files": [
   F("services/payments/PaymentHandler.java", "java", "// Consume OrderPlaced; charge once per order, whatever the delivery count.\n@Transactional\npublic void on(OrderPlaced e) {\n    if (seen.existsById(e.eventId())) return;\n    seen.save(new SeenEvent(e.eventId()));\n    try {\n        Receipt r = provider.charge(\"order-\" + e.orderId(), Money.cents(e.totalCents()));\n        events.publish(new PaymentTaken(e.orderId(), r.id()));\n    } catch (Declined ex) {\n        events.publish(new PaymentFailed(e.orderId(), ex.reason()));\n    }\n}\n"),
   F("services/payments/schema.sql", "sql", "create table seen_events (event_id text primary key, processed_at timestamptz not null default now());\ncreate table charges (order_id bigint primary key, receipt_id text not null, amount_cents bigint not null);\n"),
  ],
  "terminal": T("Build payments in the simulator.", [
   ("Build image", "podman build -t localhost/payments:1.0 services/payments", "podman build -t localhost/payments:1.0 services\\payments", "Successfully tagged localhost/payments:1.0"),
   ("Watch saga events", "kafka-console-consumer.sh --topic payments.events --bootstrap-server localhost:9092 --max-messages 2", "kafka-console-consumer.bat --topic payments.events --bootstrap-server localhost:9092 --max-messages 2", "PaymentTaken order 42 rcpt-9"),
  ])},
 {"n": 5, "title": "Notify service (Node, MongoDB read model) and nightly repricing lock",
  "explain": "Notify builds a per-customer order view in MongoDB from events. The nightly repricing job in the same service shows the Redis lease pattern: token-acquired, watchdog-renewed, fenced writes.",
  "commands": [C("Build the notify image", "podman build -t localhost/notify:1.0 services/notify", "podman build -t localhost/notify:1.0 services\\notify")],
  "files": [
   F("services/notify/reprice.js", "js", "// Nightly repricing owned by one instance via a Redis lease.\nconst token = crypto.randomUUID();\nconst got = await redis.set('lock:repricing', token, 'NX', 'PX', 30000);\nif (!got) process.exit(0); // another instance owns tonight's run\nconst renew = setInterval(() => redis.eval(RENEW_LUA, 1, 'lock:repricing', token), 10000);\ntry {\n  const fence = await priceStore.nextFence(); // rising token per grant\n  await repriceAll({ fence });               // store rejects older fences\n} finally {\n  clearInterval(renew);\n  await redis.eval(RELEASE_LUA, 1, 'lock:repricing', token); // token-checked\n}\n"),
   F("services/notify/view.js", "js", "// Read model: one document per customer, updated idempotently by event id.\nasync function onOrderEvent(e) {\n  if (await seen.has(e.eventId)) return;\n  await customers.updateOne(\n    { _id: e.customerId },\n    { $set: { lastOrder: e.orderId, status: e.type }, $push: { seen: e.eventId } },\n    { upsert: true });\n}\n"),
  ],
  "terminal": T("Build notify and inspect the lock in the simulator.", [
   ("Build image", "podman build -t localhost/notify:1.0 services/notify", "podman build -t localhost/notify:1.0 services\\notify", "Successfully tagged localhost/notify:1.0"),
   ("Rival tries the lock", "redis-cli SET lock:repricing tok-2 NX PX 30000", "redis-cli SET lock:repricing tok-2 NX PX 30000", "(nil)"),
  ])},
 {"n": 6, "title": "Gateway, config server, and resilience defaults",
  "explain": "The gateway routes public paths, enforces rate limits, and stamps identity headers. The config repo holds shared settings per service; secrets stay in environment variables. Breaker and timeout defaults ship in the service template.",
  "commands": [C("Start the local stack", "podman compose up -d", "podman compose up -d")],
  "files": [
   F("services/gateway/routes.yml", "yaml", "routes:\n  - id: orders\n    uri: lb://orders\n    predicates: [\"Path=/api/orders/**\"]\n    filters:\n      - name: RequestRateLimiter\n        args: {redis-rate-limiter.replenishRate: 100, redis-rate-limiter.burstCapacity: 200}\n  - id: stock-grpc\n    uri: grpc://stock:50051\n    predicates: [\"Path=/grpc/shop.v1.StockService/**\"]\n"),
   F("config-repo/application.yml", "yaml", "# Shared defaults. Secrets never live here.\nresilience:\n  payments: {timeout: 3s, breakerFailureRate: 50, halfOpenCalls: 3}\n  stock: {timeout: 1s, retries: 2}\nlogging: {format: json, request-id-header: X-Request-Id}\n"),
   F("config-repo/orders-service.yml", "yaml", "spring:\n  datasource:\n    url: ${ORDERS_DB_URL}   # injected per environment, never committed\nsaga:\n  pending-timeout: 15m      # alert if an order stays PENDING past this\n"),
  ],
  "terminal": T("Run the stack locally in the simulator.", [
   ("Start everything", "podman compose up -d", "podman compose up -d", "Container orders Started\nContainer stock Started\nContainer payments Started\nContainer gateway Started"),
   ("Call through the gateway", "curl -s localhost:8080/api/orders -H \"Idempotency-Key: k-1\" -H \"X-User-Id: u-7\"", "curl.exe -s http://localhost:8080/api/orders -H \"Idempotency-Key: k-1\" -H \"X-User-Id: u-7\"", "{\"id\":42,\"status\":\"PENDING\"}"),
  ])},
 {"n": 7, "title": "Kubernetes manifests and probes",
  "explain": "The same images deploy with one Deployment and Service per service. Probes gate traffic and restarts; resource requests reserve capacity; secrets arrive from the platform secret store.",
  "commands": [C("Deploy to the cluster", "kubectl apply -f k8s/", "kubectl apply -f k8s/")],
  "files": [
   F("k8s/orders.yaml", "yaml", "apiVersion: apps/v1\nkind: Deployment\nmetadata: {name: orders}\nspec:\n  replicas: 2\n  selector: {matchLabels: {app: orders}}\n  template:\n    metadata: {labels: {app: orders}}\n    spec:\n      containers:\n        - name: orders\n          image: localhost/orders:1.0\n          ports: [{containerPort: 8080}]\n          readinessProbe: {httpGet: {path: /actuator/health/readiness, port: 8080}}\n          livenessProbe: {httpGet: {path: /actuator/health/liveness, port: 8080}}\n          resources:\n            requests: {cpu: \"250m\", memory: \"256Mi\"}\n            limits: {cpu: \"500m\", memory: \"512Mi\"}\n          envFrom: [{secretRef: {name: orders-secrets}}]\n---\napiVersion: v1\nkind: Service\nmetadata: {name: orders}\nspec:\n  selector: {app: orders}\n  ports: [{port: 80, targetPort: 8080}]\n"),
   F("k8s/kafka-note.txt", "text", "Kafka runs as a managed service or a StatefulSet cluster in production.\nFor local learning, run it with Podman Compose beside the services.\nTopics: orders.events, payments.events, stock.events. Retention 7 days.\n"),
  ],
  "terminal": T("Deploy and verify in the simulator.", [
   ("Apply manifests", "kubectl apply -f k8s/", "kubectl apply -f k8s/", "deployment.apps/orders created\nservice/orders created"),
   ("Check rollout", "kubectl rollout status deployment/orders", "kubectl rollout status deployment/orders", "deployment \"orders\" successfully rolled out"),
   ("Restart one pod on purpose", "kubectl delete pod -l app=orders --field-selector=status.phase=Running", "kubectl delete pod -l app=orders --field-selector=status.phase=Running", "pod \"orders-6d9f7c9b4-x2\" deleted"),
  ])},
 {"n": 8, "title": "Verify end to end and rehearse failures",
  "explain": "Drive one order through the gateway, watch the saga converge, then break payments three ways. Each failure has a named signal, a stop condition, and a fix recorded in a runbook.",
  "commands": [C("Place an order", "curl -s -X POST localhost:8080/api/orders -H \"Idempotency-Key: k-42\" -H \"X-User-Id: u-7\" -d '{\"customerId\":7,\"sku\":\"mug-blue\",\"qty\":2}'",
                  "curl.exe -s -X POST http://localhost:8080/api/orders -H \"Idempotency-Key: k-42\" -H \"X-User-Id: u-7\" -d '{\"customerId\":7,\"sku\":\"mug-blue\",\"qty\":2}'")],
  "files": [
   F("docs/runbook.md", "text", "# Runbooks\n\n## Payments slow (p99 over 2s for 5m)\n1. Check breaker state and provider status page.\n2. Shed load: lower gateway rate for /api/orders.\n3. Orders stay PENDING; saga timeout alerts at 15m.\n4. Roll back the last payments deploy if it correlates.\n\n## Outbox backlog growing\n1. Check relay lag and Kafka health.\n2. Scale relay instances (rows are claimed by id).\n3. Never edit sent rows; replay by event id if needed.\n\n## Repricing lock stuck\n1. PTTL lock:repricing should fall every second.\n2. If the owner died, expiry frees it within 30s.\n3. Fencing protects prices; verify fence monotonicity.\n"),
  ],
  "terminal": T("Drive the flow and break it in the simulator.", [
   ("Place order 42", "curl -s -X POST localhost:8080/api/orders -H \"Idempotency-Key: k-42\" -d '{\"customerId\":7,\"sku\":\"mug-blue\",\"qty\":2}'", "curl.exe -s -X POST http://localhost:8080/api/orders -H \"Idempotency-Key: k-42\" -d '{\"customerId\":7,\"sku\":\"mug-blue\",\"qty\":2}'", "{\"id\":42,\"status\":\"PENDING\"}"),
   ("Watch it converge", "kafka-console-consumer.sh --topic payments.events --bootstrap-server localhost:9092 --max-messages 1", "kafka-console-consumer.bat --topic payments.events --bootstrap-server localhost:9092 --max-messages 1", "PaymentTaken order 42"),
   ("Inject payment latency", "toxiproxy-cli toxic add payments latency -a latency=300", "toxiproxy-cli toxic add payments latency -a latency=300", "added latency toxic to payments"),
   ("Remove the fault", "toxiproxy-cli toxic remove payments latency", "toxiproxy-cli toxic remove payments latency", "removed latency toxic"),
  ])},
]

cap = {
 "meta": {"topic": "Microservices", "slug": "microservices",
          "title": "Capstone: polyglot shop with gateway, Kafka saga, Redis lock, SQL and NoSQL stores"},
 "overview": "Build a small shop from five services in three languages. Java orders (PostgreSQL, outbox) and payments, a Go stock service over gRPC, and a Node notify service with a MongoDB read model and a Redis-locked nightly job. One gateway fronts the public API, a config repo holds shared settings, Podman runs everything locally, and the same images deploy to Kubernetes. The order flow is a saga, so a declined card releases stock cleanly.",
 "architecture": {"engine": "animated-svg", "title": "Capstone architecture",
   "steps": [
    {"label": "Enter", "detail": "Browser calls the gateway. Rate limit and identity are checked; a request id is stamped."},
    {"label": "Order", "detail": "Orders saves PENDING plus its outbox event in one PostgreSQL commit."},
    {"label": "Reserve and pay", "detail": "Stock reserves over gRPC. Payments consumes OrderPlaced and charges once with an idempotency key."},
    {"label": "Converge", "detail": "PaymentTaken confirms the order. Notify updates the MongoDB view. A decline releases stock instead."},
    {"label": "Nightly", "detail": "One notify instance wins the Redis lease and reprices with fenced writes."},
   ],
   "staticFrame": "Gateway to orders, stock, and payments; Kafka carries events; notify builds the view; a Redis lease guards the nightly job."},
 "prerequisites": ["Podman 5 (or Podman Desktop on Windows) and Kubernetes via Podman Desktop or minikube", "Java 21, Go 1.22, Node 20 toolchains", "protoc with Go and Java plugins", "PostgreSQL 16, MongoDB 7, Redis 7, Kafka 3.7 running locally or in Podman"],
 "steps": steps,
 "tree": "shop/\n├── contracts/shop.proto\n├── config-repo/ (application.yml, orders-service.yml)\n├── services/\n│   ├── orders/   (Java, PostgreSQL, outbox)\n│   ├── payments/ (Java, provider idempotency key)\n│   ├── stock/    (Go, gRPC Reserve, Redis counts)\n│   ├── notify/   (Node, MongoDB view, Redis-locked repricing)\n│   └── gateway/  (routes and rate limits)\n├── k8s/orders.yaml\n└── docs/runbook.md",
 "config": [
   F(".env.example", "bash", "# Copy per environment. Real secrets never enter source control.\nORDERS_DB_URL=jdbc:postgresql://localhost:5432/orders\nPAYMENTS_PROVIDER_KEY=replace-via-secret-store\nREDIS_URL=redis://localhost:6379\nKAFKA_BOOTSTRAP=localhost:9092\n"),
   F("compose.yaml", "yaml", "services:\n  postgres: {image: docker.io/library/postgres:16, ports: [\"5432:5432\"]}\n  mongo: {image: docker.io/library/mongo:7, ports: [\"27017:27017\"]}\n  redis: {image: docker.io/library/redis:7, ports: [\"6379:6379\"]}\n  kafka: {image: docker.io/apache/kafka:3.7.0, ports: [\"9092:9092\"]}\n  orders: {image: localhost/orders:1.0, ports: [\"8080:8080\"]}\n  stock: {image: localhost/stock:1.0, ports: [\"50051:50051\"]}\n  payments: {image: localhost/payments:1.0}\n  notify: {image: localhost/notify:1.0}\n  gateway: {image: localhost/gateway:1.0, ports: [\"8080:8080\"]}\n"),
 ],
 "deploymentChecklist": [
  "Images scanned in CI; digests pinned in k8s manifests, never latest in production",
  "Secrets injected from the platform secret store; config repo holds references only",
  "Probes green, resource requests set, rollout watched to completion",
  "Kafka topics created with retention and partition counts documented",
  "Dashboards and SLO alerts live before the first real customer",
  "Rollback: previous image digest redeployed, saga pending orders drain via events",
 ],
 "failures": [
  {"symptom": "Order stays PENDING past 15 minutes", "cause": "Payments breaker open or provider down; outbox relay may also lag", "fix": "Check breaker state and payments.events lag. Shed gateway load if needed. The saga timeout alert names the order; replay is safe by event id."},
  {"symptom": "Stock oversells on a hot SKU", "cause": "Reserve raced without the seen-check, or counts drifted from the snapshot", "fix": "Rebuild counts from the Postgres snapshot, verify the idempotent Reserve path, and add a store-side guard so available never goes below zero."},
  {"symptom": "Repricing runs twice or not at all", "cause": "Lease expired mid-run (pause) or the owner crashed before release", "fix": "Expiry frees a crashed owner within the TTL. Fencing rejects stale writers. Check PTTL trend and the fence sequence in the price store."},
 ],
 "extensions": [
  "Add a search read model fed by events, with a version-guarded consumer",
  "Replace the outbox relay poller with Debezium change data capture",
  "Split notify into email and push consumers with separate consumer groups",
  "Add a chaos drill schedule: monthly latency and pod-kill game days with runbook updates",
 ],
}

dump("src/data/e2eProject.json", cap)
print("ok")
