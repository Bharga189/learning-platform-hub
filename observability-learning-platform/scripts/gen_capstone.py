from helper import dump

def T(welcome, cmds):
    return {"welcome": welcome, "commands": [
        {"name": n, "description": n, "linux": l, "windows": w, "output": o} for n, l, w, o in cmds]}

def C(label, linux, windows):
    return {"label": label, "linux": linux, "windows": windows}

def F(path, lang, code):
    return {"path": path, "lang": lang, "code": code}

steps = [
 {"n": 1, "title": "Score your context and pick the stack",
  "explain": "Measure log volume, query style, team size, retention law, and budget shape. Write the choice and the revisit trigger down. Example context here: a growing shop, 40 GB/day, label-led queries, no audit law yet.",
  "commands": [C("Measure one day of logs", "du -sh /var/log/shop/ && wc -l /var/log/shop/*.log",
                 "Get-ChildItem C:\\shop\\*.log | Measure-Object Length -Sum")],
  "files": [
   F("docs/observability-choice.md", "text", "# Context choice\n\nVolume: 40 GB/day, forecast 400 GB/day at 10x.\nQueries: label-led (service, level, trace_id), rare free text.\nTeam: 5 engineers, no dedicated platform person.\nLaw: none yet; revisit if payments rules apply.\nChoice: Prometheus + Loki + Tempo + Grafana, OpenTelemetry in apps.\nDay-one contract: JSON logs, shared fields, trace_id everywhere.\nRevisit trigger: 10x volume or first audit duty.\n"),
   F("README.md", "text", "# Observability capstone\n\nSmall shop services emit JSON logs, Prometheus metrics, and OTel traces.\nA collector enriches and samples, then ships to Loki and Tempo.\nGrafana links metric alert -> trace exemplar -> log lines by trace_id.\n"),
  ],
  "terminal": T("Measure volume in the simulator.", [
   ("Count log size", "du -sh /var/log/shop/orders.log", "Get-ChildItem C:\\shop\\orders.log | Select-Object Length", "4.2 GB/day projected"),
   ("Record the choice", "echo '40 GB/day, label-led -> Loki/Tempo/Prometheus'", "echo '40 GB/day, label-led -> Loki/Tempo/Prometheus'", "choice recorded with revisit trigger"),
  ])},
 {"n": 2, "title": "Emit structured JSON logs with a shared field contract",
  "explain": "Every service writes one JSON object per event to stdout. Shared fields: time, level, service, version, trace_id, span_id, outcome, duration_ms, domain ids. No secrets, no full bodies.",
  "commands": [C("Check JSON shape", "jq -c . orders.json.log | head -3", "Get-Content orders.json.log | Select-Object -First 3")],
  "files": [
   F("services/orders/log-fields.md", "text", "# Shared log fields (all services, all languages)\n\ntime (RFC3339 UTC), level, service, version,\ntrace_id, span_id, outcome, duration_ms,\norder_id / customer_id when relevant.\nNever: passwords, tokens, Authorization header, card numbers, emails.\n"),
   F("services/orders/main.go", "go", "package main\n\nimport \"log/slog\"\n\n// One JSON line per event. Ids come from request context.\nfunc logDone(r *Request, ms int64) {\n    slog.Info(\"order_done\", \"service\", \"orders\", \"version\", \"1.4.2\",\n        \"trace_id\", r.TraceID, \"order\", r.OrderID, \"outcome\", \"ok\", \"duration_ms\", ms)\n}\n"),
   F("services/payments/OrderDone.java", "java", "// Java twin: same field names, same JSON shape.\nlog.info(\"payment_done\", kv(\"service\", \"payments\"),\n    kv(\"trace_id\", traceId), kv(\"order\", orderId), kv(\"outcome\", \"ok\"));\n"),
  ],
  "terminal": T("Inspect JSON logs in the simulator.", [
   ("Sample lines", "head -3 orders.json.log", "Get-Content orders.json.log | Select-Object -First 3", "{\"service\":\"orders\",\"outcome\":\"ok\",\"trace_id\":\"4f2a\"}"),
   ("Distinct traces", "jq -r .trace_id orders.json.log | sort -u | head", "(Get-Content orders.json.log | ConvertFrom-Json).trace_id | Sort-Object -Unique | Select-Object -First 5", "4f2a\n9c11"),
  ])},
 {"n": 3, "title": "Add RED metrics and a burn alert",
  "explain": "Metrics answer how much and how fast. Add rate, errors, duration histograms, and saturation. Alert on error burn rate, not CPU. Link the alert to a dashboard and a log query.",
  "commands": [C("Read the error counter", "curl -s localhost:9090/metrics | grep http_requests_total",
                 "curl.exe -s http://localhost:9090/metrics | Select-String http_requests_total")],
  "files": [
   F("prometheus/alerts.yml", "yaml", "groups:\n  - name: shop-burn\n    rules:\n      - alert: FastBurn\n        expr: |\n          sum(rate(http_errors_total{service=\"orders\"}[5m]))\n          / sum(rate(http_requests_total{service=\"orders\"}[5m])) > 0.02\n        for: 5m\n        labels: {severity: page}\n        annotations:\n          runbook: \"docs/runbook.md#first-15-minutes\"\n          dashboard: \"grafana/shop-orders\"\n"),
   F("services/orders/metrics.md", "text", "# RED per service\nRate: http_requests_total{service,status}\nErrors: same counter status=5xx, burn alert above\nDuration: http_duration_seconds histogram -> p95\nSaturation: queue depth gauge, DB pool waiting gauge\nLabels allowed: service, route, status. No user ids, no request ids.\n"),
  ],
  "terminal": T("Query metrics in the simulator.", [
   ("Error ratio now", "curl -s 'localhost:9090/api/v1/query?query=rate(http_errors_total[5m])'", "curl.exe -s 'localhost:9090/api/v1/query?query=rate(http_errors_total[5m])'", "0.003 (normal under 0.005)"),
   ("p95 latency", "echo 'histogram_quantile(0.95, rate(http_duration_bucket[5m]))'", "echo 'histogram_quantile(0.95, rate(http_duration_bucket[5m]))'", "p95 = 0.42s"),
  ])},
 {"n": 4, "title": "Instrument traces end to end with OpenTelemetry",
  "explain": "Auto-instrument HTTP, DB, and Kafka libraries. Add manual spans for business steps. Propagate traceparent on every hop, including async consumers. Logs carry the same trace_id.",
  "commands": [C("Validate trace propagation", "grep -h traceparent /var/log/shop/*.log | head",
                 "Select-String -Path C:\\shop\\*.log -Pattern traceparent | Select-Object -First 5")],
  "files": [
   F("services/orders/trace.md", "text", "# Trace rules\n\nGateway mints trace_id. Every hop reads and writes traceparent.\nManual spans: place_order, reserve_stock, charge_payment.\nKafka producers inject context; consumers extract before handling.\nIf a hop drops propagation, add a test that fails the build.\n"),
   F("services/stock/reserve.go", "go", "package main\n\n// Business step gets its own span under the handler span.\nctx, span := tracer.Start(ctx, \"reserve_stock\")\ndefer span.End()\nspan.SetAttributes(attribute.String(\"sku\", req.Sku))\n"),
  ],
  "terminal": T("Follow one trace in the simulator.", [
   ("List spans of one trace", "grep 4f2a spans.log", "Select-String 4f2a spans.log", "checkout 0ms, orders 10ms, payments 40ms, bank ERROR"),
   ("Name the slow hop", "echo 'payments owns 900 of 950ms'", "echo 'payments owns 900 of 950ms'", "start at payments; bank timed out"),
  ])},
 {"n": 5, "title": "Run the collector pipeline to Loki and Tempo",
  "explain": "Apps send OTLP to a local collector. It batches, adds service and version, scrubs secrets, and exports logs to Loki and traces to Tempo. Backends swap by config, not code.",
  "commands": [C("Validate collector config", "otelcol-contrib validate --config collector.yaml",
                 "otelcol-contrib validate --config collector.yaml")],
  "files": [
   F("collector.yaml", "yaml", "receivers:\n  otlp:\n    protocols: {grpc: {endpoint: 0.0.0.0:4317}, http: {endpoint: 0.0.0.0:4318}}\nprocessors:\n  - batch\n  - attributes:\n      actions:\n        - {key: service.version, value: \"1.4.2\", action: upsert}\n  - redaction:\n      blocked_values: [\"password\", \"authorization\", \"token\"]\nexporters:\n  otlp/tempo: {endpoint: tempo:4317}\n  loki: {endpoint: http://loki:3100/loki/api/v1/push}\nservice:\n  pipelines:\n    traces: {receivers: [otlp], processors: [batch], exporters: [otlp/tempo]}\n    logs: {receivers: [otlp], processors: [batch, redaction], exporters: [loki]}\n"),
   F("compose.yaml", "yaml", "services:\n  collector: {image: otel/opentelemetry-collector-contrib:0.110.0, ports: [\"4317:4317\", \"4318:4318\"]}\n  loki: {image: grafana/loki:3.2.0, ports: [\"3100:3100\"]}\n  tempo: {image: grafana/tempo:2.6.0, ports: [\"3200:3200\"]}\n  prometheus: {image: prom/prometheus:v2.54.0, ports: [\"9090:9090\"]}\n  grafana: {image: grafana/grafana:11.2.0, ports: [\"3000:3000\"]}\n"),
  ],
  "terminal": T("Validate and watch the collector in the simulator.", [
   ("Validate config", "otelcol-contrib validate --config collector.yaml", "otelcol-contrib validate --config collector.yaml", "config accepted: 2 pipelines"),
   ("Receiver counters", "curl -s localhost:8888/metrics | grep otelcol_receiver_accepted", "curl.exe -s http://localhost:8888/metrics | Select-String otelcol_receiver", "accepted_spans rising, no drops"),
  ])},
 {"n": 6, "title": "Query by labels, then link logs to traces",
  "explain": "In Loki, filter by labels first (service, level), then by text. Add a Grafana derived field so a log trace_id becomes a link to the Tempo trace. Verify one request across three services.",
  "commands": [C("Label query in Loki", "curl -G -s localhost:3100/loki/api/v1/query_range --data-urlencode 'query={service=\"orders\",level=\"ERROR\"}'",
                 "curl.exe -G -s http://localhost:3100/loki/api/v1/query_range --data-urlencode 'query={service=\"orders\",level=\"ERROR\"}'")],
  "files": [
   F("grafana/derived-fields.yaml", "yaml", "# Loki datasource derived field: log text -> trace link\nderivedFields:\n  - name: TraceId\n    matcher: {regex: '\"trace_id\":\"([a-f0-9]+)\"'}\n    url: \"http://localhost:3000/a/grafana-exemplars-app/explore?traceId=$${1}\"\n"),
   F("docs/queries.md", "text", "# Day-one queries\n\nErrors last hour: {service=\"orders\",level=\"ERROR\"}\nOne request: |= \"4f2a\"  (trace_id text)\nSlow calls: metrics p95 alert -> exemplar trace -> traces above\nFree text (rare): keep fields flat so label queries suffice\n"),
  ],
  "terminal": T("Run label queries in the simulator.", [
   ("Errors by label", "curl -G -s localhost:3100/loki/api/v1/query_range --data-urlencode 'query={service=\"orders\"} |= \"payment_failed\"'", "curl.exe -G -s http://localhost:3100/loki/api/v1/query_range --data-urlencode 'query={service=\"orders\"} |= \"payment_failed\"'", "3 lines with trace_id 4f2a"),
   ("Open linked trace", "tempo-cli query trace-id 4f2a", "tempo-cli query trace-id 4f2a", "3 spans, bank span ERROR timeout"),
  ])},
 {"n": 7, "title": "Sample traces, scrub secrets, tier retention",
  "explain": "Tail-sample in the collector: keep errors and slow traces 100%, baseline 5%. Scrub at source and collector, prove with canary secrets in CI. Tier retention: logs 7d hot, traces 30d, metrics dual retention.",
  "commands": [C("Check sampling counters", "curl -s localhost:8888/metrics | grep tail_sampling",
                 "curl.exe -s http://localhost:8888/metrics | Select-String tail_sampling")],
  "files": [
   F("collector-sampling.yaml", "yaml", "processors:\n  tail_sampling:\n    policies:\n      - {name: errors, type: status_code, status_codes: [ERROR]}\n      - {name: slow, type: latency, threshold_ms: 500}\n      - {name: baseline, type: probabilistic, sampling_percentage: 5}\n# Shed order under load: debug logs first, info next, errors last. Never block requests.\n"),
   F("retention.md", "text", "# Retention and cost tiers\n\nLogs: 7 days hot in Loki, then drop (debug 1 day).\nTraces: 30 days in Tempo object storage, tail-sampled.\nMetrics: 15s resolution 14 days, 5m downsampled 90 days.\nWatch weekly: series count, GB/day, top talker services.\nLabels allowed on metrics: service, route, status only.\n"),
   F("ci/canary-scan.sh", "bash", "#!/bin/sh\n# Planted canary must never reach log files or indexes.\ngrep -R \"CANARY_SECRET\" logs/ && exit 1 || echo \"canary clean\"\n"),
  ],
  "terminal": T("Prove sampling and scrubbing in the simulator.", [
   ("Sampling counters", "curl -s localhost:8888/metrics | grep tail_sampling", "curl.exe -s http://localhost:8888/metrics | Select-String tail_sampling", "kept_error=812 kept_slow=301 baseline=420 dropped=91k"),
   ("Canary scan", "grep -R CANARY_SECRET logs/ || echo clean", "Select-String -Path logs\\* -Pattern CANARY_SECRET; echo clean", "canary clean"),
  ])},
 {"n": 8, "title": "Dashboards, alerts, and an incident drill",
  "explain": "Link every alert to dashboard, log query, runbook, and recent deploys. Run a drill: inject bank latency, time detect/locate/mitigate, verify on the same query that paged. Update the runbook the same day.",
  "commands": [C("Inject bank latency for the drill", "toxiproxy-cli toxic add bank -t latency -a latency=800",
                 "toxiproxy-cli toxic add bank -t latency -a latency=800")],
  "files": [
   F("docs/runbook.md", "text", "# First 15 minutes\n\n1. Confirm: error burn ratio and saturation on dashboard.\n2. Scope: service, version, region fields in logs.\n3. Locate: exemplar trace -> waterfall -> slow/error span.\n4. Mitigate: rollback bad version, shed retries, lower rate limit.\n5. Verify: burn ratio under 0.5% for 10 minutes, same query.\n\n## Drill notes\nInject latency with toxiproxy. Record detect/locate/mitigate times.\nFix one finding into the runbook before closing the drill.\n"),
   F("grafana/shop-orders.md", "text", "# Dashboard panels per service\nRate, error ratio, p95 duration, saturation (queue + pool).\nEach panel links: exemplar trace, Loki query outcome=payment_failed,\nrunbook anchor, deploy markers (version field).\n"),
  ],
  "terminal": T("Run the drill in the simulator.", [
   ("Arm latency toxic", "toxiproxy-cli toxic add bank -t latency -a latency=800", "toxiproxy-cli toxic add bank -t latency -a latency=800", "bank proxy: latency 800ms armed"),
   ("Watch burn query", "curl -s 'localhost:9090/api/v1/query?query=rate(http_errors_total[5m])'", "curl.exe -s 'localhost:9090/api/v1/query?query=rate(http_errors_total[5m])'", "spike during drill, then green after fix"),
   ("Remove fault and verify", "toxiproxy-cli toxic remove bank latency", "toxiproxy-cli toxic remove bank latency", "removed; burn back under 0.5% for 10m"),
  ])},
]

cap = {
 "meta": {"topic": "Microservices Observability and Logging", "slug": "observability",
          "title": "Capstone: pick, build, and prove an observability stack for a polyglot shop by context"},
 "overview": "Start from measured context, not fashion. Instrument a small shop (Java orders/payments, Go stock, Node notify) with JSON logs, RED metrics, and OpenTelemetry traces. Run a collector that enriches, samples, and scrubs, then ship to Prometheus, Loki, and Tempo. Finish with linked alerts and a timed incident drill. The same app emit contract lets you swap to managed logs, OpenSearch, or an APM vendor by config when context changes.",
 "architecture": {"engine": "animated-svg", "title": "Capstone architecture",
   "steps": [
    {"label": "Emit", "detail": "Services write JSON logs to stdout and OTLP spans/metrics to the collector. Trace ids ride on every signal."},
    {"label": "Collect", "detail": "Collector batches, adds version, tail-samples traces, and scrubs secrets. It never blocks user requests."},
    {"label": "Store", "detail": "Prometheus holds metrics, Loki holds label-indexed logs, Tempo holds sampled traces in object storage."},
    {"label": "Correlate", "detail": "Alert exemplar opens a trace; log derived field opens the same trace; waterfall names the slow hop."},
    {"label": "Prove", "detail": "A latency drill measures detect, locate, mitigate, and verify on the same queries that paged."},
   ],
   "staticFrame": "Apps -> OTel collector -> Prometheus, Loki, Tempo -> Grafana with linked alert, trace, and logs."},
 "prerequisites": ["Podman 5 or Docker with Compose; Prometheus 2.x, Loki 3.x, Tempo 2.x images", "OpenTelemetry SDK or agent for Java, Go, Node", "toxiproxy-cli for the latency drill", "A small polyglot shop or the microservices capstone services to instrument"],
 "steps": steps,
 "tree": "shop-observability/\n├── docs/ (observability-choice.md, queries.md, runbook.md, retention.md)\n├── collector.yaml + collector-sampling.yaml\n├── compose.yaml (collector, loki, tempo, prometheus, grafana)\n├── services/ (orders Java, stock Go, notify Node)\n├── prometheus/alerts.yml\n├── grafana/derived-fields.yaml\n└── ci/canary-scan.sh",
 "config": [
   F(".env.example", "bash", "# Copy per environment. Real secrets never enter source control.\nOTEL_EXPORTER_OTLP_ENDPOINT=http://collector:4318\nLOKI_URL=http://loki:3100\nTEMPO_URL=http://tempo:3200\nPROMETHEUS_URL=http://prometheus:9090\n"),
   F("compose.yaml", "yaml", "services:\n  collector: {image: otel/opentelemetry-collector-contrib:0.110.0, ports: [\"4317:4317\", \"4318:4318\"]}\n  loki: {image: grafana/loki:3.2.0, ports: [\"3100:3100\"]}\n  tempo: {image: grafana/tempo:2.6.0, ports: [\"3200:3200\"]}\n  prometheus: {image: prom/prometheus:v2.54.0, ports: [\"9090:9090\"]}\n  grafana: {image: grafana/grafana:11.2.0, ports: [\"3000:3000\"]}\n"),
 ],
 "deploymentChecklist": [
  "Context scored: GB/day, query style, team, law, revisit trigger written down",
  "JSON field contract and allowed metric labels enforced in CI",
  "Trace propagation tests pass for sync and async hops",
  "Collector tail-sampling keeps errors/slow; shed order documented",
  "Canary secret scan clean in logs and indexes",
  "Alerts link dashboard, log query, runbook, recent deploys",
  "Retention tiers and weekly series/GB review scheduled",
 ],
 "failures": [
  {"symptom": "Alert fires but no trace opens", "cause": "One hop drops traceparent, or exemplars are off on the histogram", "fix": "Check propagation per hop with a failing build test; enable exemplars on the key histogram; fall back to log search by trace_id."},
  {"symptom": "Log bill triples overnight", "cause": "Debug leak in production or a new high-cardinality field indexed as a label", "fix": "Rank services by GB/day, kill the debug leak, un-label the field, tier retention. Add a GB/day alert."},
  {"symptom": "Error traces missing during an incident", "cause": "Head sampling dropped the rare error traces", "fix": "Switch to collector tail sampling: status_code ERROR policy plus latency policy, baseline 5%."},
  {"symptom": "Secret appears in indexed logs", "cause": "Mask only in the UI; a header or SQL param carried it", "fix": "Mask at source, add collector redaction, rerun canary scan until clean, review access roles."},
 ],
 "extensions": [
  "Swap Loki exporters to managed cloud logs by collector config only, and compare cost at 10x volume",
  "Add an OpenSearch tier for analyst free-text questions behind the same field contract",
  "Add audit logging as a separate locked pipeline for payment actions",
  "Run monthly game days: latency, pod kill, and a cardinality drill with timed first 15 minutes",
 ],
}

dump("src/data/e2eProject.json", cap)
print("ok")
