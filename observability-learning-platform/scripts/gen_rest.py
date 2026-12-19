import json, sys
sys.path.insert(0,'scripts')
from helper import dump

BASIC=["b1-what-observability-means","b2-your-first-log-lines","b3-structured-json-logging","b4-metrics-that-warn-you","b5-traces-follow-one-request"]
ADV=["a1-logging-approaches-compared","a2-log-pipelines-and-stores","a3-metrics-and-tracing-tooling","a4-opentelemetry-standard","a5-choose-by-context"]
DEEP=["d1-correlate-signals","d2-cardinality-cost-retention","d3-sampling-and-collector-internals","d4-security-privacy-in-telemetry","d5-incident-drills-with-signals"]

def q(qid,text,opts,correct,exp,tags):
    return {"id":qid,"type":"mcq","prompt":text,"options":opts,"answerIndex":correct,"explanation":exp,"difficulty":"medium","tags":tags}

def quiz(qid,tier,title,mids,qs):
    return {"id":qid,"tier":tier,"title":title,"moduleIds":mids,"questions":qs}

quizzes=[
 quiz("q-basic","basic","Basic Tier Check",BASIC,[
  q("q-basic-1","What is observability in one line?",["More dashboards","Answer new fault questions from emitted data without code changes","Longer log files","Bigger servers"],1,"Observability answers unplanned questions from data already sent out.",["foundations"]),
  q("q-basic-2","Metrics jump but logs are silent. Best next signal?",["Restart everything","Traces with trace_id from the alert's exemplar","Print more banners","Ignore metrics"],1,"A trace locates the slow or failing hop.",["signals"]),
  q("q-basic-3","Best default level for a handled retry that later succeeded?",["ERROR","DEBUG in prod always","WARN","TRACE"],2,"WARN: odd but handled.",["logging"]),
  q("q-basic-4","Why print logs to stdout in containers?",["Faster disk","Platform collects stdout and survives restarts","Pretty colours","No files at all"],1,"Container files vanish; stdout is the collection path.",["logging"]),
  q("q-basic-5","Structured JSON beats text because?",["Shorter","Fields are filterable (level, outcome, trace_id)","No parser ever","Prettier fonts"],1,"Labelled fields support exact filters.",["logging"]),
  q("q-basic-6","A counter vs a gauge?",["Counter up/down, gauge only up","Counter only up (totals), gauge up/down (current)","Same thing","Gauge counts requests"],1,"Queue depth is a gauge; total errors a counter.",["metrics"]),
  q("q-basic-7","p95 latency 0.42s means?",["All calls 0.42s","95% of calls finished by 0.42s","Average is 0.42s","Max is 0.42s"],1,"Percentile, not average or max.",["metrics"]),
  q("q-basic-8","Broken trace chain usually means?",["Fast system","One hop drops trace propagation","Too many spans","Sampling off"],1,"Each service must pass traceparent onward.",["tracing"]),
 ]),
 quiz("q-advanced","advanced","Advanced Tier Check",ADV,[
  q("q-advanced-1","Audit logs must never be?",["Encrypted","Sampled or dropped","Indexed","Hashed"],1,"Sampling audit records breaks legal proof.",["logging"]),
  q("q-advanced-2","Domain events differ from debug logs because?",["They are shorter","They rebuild state and need schema care","They lack timestamps","They are text only"],1,"Events are business truth, not debug chatter.",["logging"]),
  q("q-advanced-3","Loki indexes mainly?",["Every word","Labels only (service, level)","User ids","Full bodies"],1,"Labels first; text scan second. Cheap at scale.",["logging"]),
  q("q-advanced-4","OpenSearch wins when?",["Volume tiny","Analysts run full-text/aggregations daily","No ops skill","Never"],1,"Full-text index cost buys analyst questions.",["tools"]),
  q("q-advanced-5","Tail sampling keeps?",["First 1% blind","Errors and slow traces 100%","Only successes","Nothing"],1,"Late decision keeps rare valuable traces.",["tracing"]),
  q("q-advanced-6","OTel collector main benefit?",["Faster apps","Swap backends and sampling by config","No SDK needed","UI charts"],1,"Apps emit once; collector routes.",["signals"]),
  q("q-advanced-7","Tiny team, low volume, no ops time. Best stack?",["Self-host ES cluster","Managed cloud logs + OTel","Nothing","Only grep"],1,"Pay per GB, keep exit via OTel.",["choosing"]),
  q("q-advanced-8","Day-one habit whatever stack wins?",["Text logs fine","Structured JSON + trace_id + semantic names","Log secrets for debug","Per-user labels"],1,"Fields keep future migrations cheap.",["choosing"]),
 ]),
 quiz("q-deep","deep","Deep Tier Check",DEEP,[
  q("q-deep-1","An exemplar is?",["A log line","Trace id sample stored beside a metric bucket","A second metric","A chart title"],1,"Alert points link straight to traces.",["signals"]),
  q("q-deep-2","user_id as a metric label causes?",["Better alerts","Cardinality explosion","Faster queries","Exemplars"],1,"Distinct values blow series count and memory.",["operations"]),
  q("q-deep-3","Telemetry under load must?",["Block requests","Shed debug first, never block checkouts","Drop errors first","Log harder"],1,"Protect users over chatter.",["operations"]),
  q("q-deep-4","Head sampling weakness?",["Cost","Drops rare error traces blind","Needs buffer","Vendor lock"],1,"Early blind choice loses gold traces.",["tracing"]),
  q("q-deep-5","Baggage headers must not carry?",["order id (allowlisted)","Secrets/PII","traceparent","tenant id checked"],1,"Baggage travels everywhere and logs may keep it.",["operations"]),
  q("q-deep-6","Correct scrub pattern?",["Hide in UI only","Mask at source + collector scrub + CI canary","Trust developers","Rotate weekly"],1,"Defense in depth proves with canaries.",["operations"]),
  q("q-deep-7","First 15 minutes end with?",["A guess","Verify on the same query that paged","Close ticket","Restart"],1,"Green evidence closes drills and incidents.",["operations"]),
  q("q-deep-8","Hot retention forever for all logs?",["Best practice","Bill explosion; tier hot/warm/cold","Required by law always","Faster"],1,"Tier by class; audit cold-locked, debug short.",["operations"]),
 ]),
]
dump("src/data/quizzes.json",{"meta":{"topic":"Microservices Observability and Logging","slug":"observability"},"quizzes":quizzes})

def qa(q,a): return {"q":q,"a":a}
def chal(title,statement,hints,solution,complexity):
    return {"title":title,"statement":statement,"hints":hints,"solution":solution,"lang":"text","complexity":complexity}
def design(prompt,points):
    return {"prompt":prompt,"talkingPoints":points}

ip={
 "meta":{"topic":"Microservices Observability and Logging","slug":"observability"},
 "levels":[
  {"id":"junior","title":"Junior","summary":"Expected to explain signals, levels, JSON fields, and reading a waterfall in plain words, with one honest example each.",
   "qa":[
    qa("What are the three signals and one question each answers?","Logs: what happened. Metrics: how much/how often. Traces: where time/failure sat in a chain."),
    qa("INFO vs WARN vs ERROR?","INFO normal events. WARN odd but handled (retry succeeded). ERROR a step failed."),
    qa("Why stdout in containers?","Platform collects stdout; container files vanish on restart."),
    qa("Name five JSON log fields you always emit.","time, level, service/version, trace_id, domain ids (order/user) plus outcome/duration."),
    qa("Counter vs gauge example?","Counter total errors (only up). Gauge queue depth (up/down)."),
    qa("What is a span and a trace?","Span one timed step. Trace tree of spans for one request."),
    qa("What does p95 mean?","95% of observations were faster than this value."),
    qa("Biggest logging sin?","Logging secrets/PII. Redact at source."),
    qa("How do logs from 3 services join?","Shared trace_id field filtered in the store."),
    qa("Text vs JSON logs trade-off?","Text human-friendly, hard to filter. JSON filterable, needs field discipline."),
   ],
   "challenges":[
    chal("Instrument one endpoint with JSON logs","Add structured logs with trace_id, outcome, duration to a hello/orders endpoint in your language. Run 10 requests and grep by trace_id.",["Pick a logger with JSON handler.","Keep a flat core field set; copy ids from request context."],"Shared fields on every line; one query returns the whole request story across services.","About 45 min. Skill: structured logging and trace ids."),
    chal("Read a waterfall","Given a trace export, name the owner of latency and the failing span. List spans by duration, mark ERROR spans, sum gaps (waiting).",["Longest bar owns budget; gaps mean waiting."],"Correct hop named with ms evidence; first fix target stated.","About 30 min. Skill: trace reading."),
   ],
   "systemDesign":[
    design("Logs for a 2-service demo",["stdout vs file; text vs JSON; retention 1 day; where trace_id lives.","stdout JSON to console/file with shared fields; no store needed yet."]),
    design("First dashboard",["Pick error ratio, p95, rate, saturation queue; one burn alert.","RED metrics plus burn alert linked to a log query."]),
   ],
   "redFlags":["Says observability means buying a dashboard","Logs secrets to debug auth","Alerts on CPU only at 3 a.m."],
   "proTips":["Say which signal answers which question before naming tools","Give a field-level example, not slogans"]},
  {"id":"mid","title":"Mid-level","summary":"Expected to run pipelines, compare Loki vs OpenSearch, configure OpenTelemetry and sampling, and choose a stack by context with numbers.",
   "qa":[
    qa("Loki vs OpenSearch in one line each?","Loki labels-only index, cheap at scale, label-led queries. OpenSearch full-text inverted index, fast free search/aggregations, heavy RAM."),
    qa("Where do sampling decisions belong?","Collector (tail) for traces; per-type policy for logs. Audit never sampled."),
    qa("What does the OTel collector buy you?","Backend/sampling swap by config. Apps emit OTLP once."),
    qa("Head vs tail sampling?","Head decides at start (cheap, blind). Tail buffers whole traces, keeps errors/slow (memory cost)."),
    qa("Fluent Bit vs app direct ship?","Agent/collector enriches (k8s meta) and buffers off the app path."),
    qa("Give your context choice for a 40 GB/day label-led team.","Grafana stack: Prometheus + Loki + Tempo, OTel in apps, tail sampling, 7d hot logs."),
    qa("What breaks if a service drops traceparent?","Chain splits; correlation and waterfalls fail downstream."),
    qa("Exemplar benefit in an incident?","Alert datapoint links to exact failing trace in one click."),
    qa("Debug logs in prod cost what?","Storage/index cost and PII risk; sample or disable."),
    qa("Retention tiers example?","Logs 7d hot/30d warm; metrics 15s 2w + 5m months; audit cold locked years."),
   ],
   "challenges":[
    chal("Stand up Loki + Tempo locally","Run collector, Loki, Tempo, Prometheus via compose. Ship one service end to end and link log trace_id to its trace.",["Derived fields turn log trace_id into trace links."],"Log line opens its trace; metric alert opens exemplar trace.","About 2 h. Skill: pipelines and correlation."),
    chal("Tail sampling policy drill","Configure collector: keep errors 100%, slow over 500ms 100%, baseline 5%. Prove with counters after injecting errors and slow calls.",["A string-attribute policy can keep a tenant path."],"Error traces all present; baseline near 5%.","About 90 min. Skill: sampling."),
   ],
   "systemDesign":[
    design("Choose stack for scale-up",["Volume 10x, team 8, queries label-led, bill hurts.","Keep OTel; flip exporters; field contract stays; note revisit trigger. Managed then Loki/Tempo/Prometheus with no app code change."]),
    design("Analytics-heavy platform",["Data team runs free-text and aggregations daily.","OpenSearch for logs, Tempo traces, Prometheus metrics; cardinality guardrails."]),
   ],
   "redFlags":["Picks a stack by fashion with no volume/query numbers","Head-samples 1% and loses every error trace","Labels metrics by user id"],
   "proTips":["Quote GB/day and query style before naming a vendor","State the revisit trigger (10x volume, first audit)"]},
  {"id":"senior","title":"Senior / Staff","summary":"Expected to design correlation, cardinality governance, privacy, and incident systems, and to defend cost choices with trade-offs.",
   "qa":[
    qa("How do you govern cardinality across 100 teams?","Label allowlist in platform lint/CI, recording rules, chargeback by series count, alerts on top series."),
    qa("Audit vs debug sampling policy difference?","Audit never sampled, append-only locked. Debug sampled by value."),
    qa("Design redaction that survives new services?","Default-deny field names, collector scrub processor, canary secrets in CI, access roles."),
    qa("Collector down / Tempo slow: app behaviour?","Queue with timeout, shed debug first, never block user path."),
    qa("When is APM SaaS the right senior call?","Small estate, no platform staff, support worth per-GB price; exit via OTel kept."),
    qa("Exemplars at high cardinality service?","Sample exemplars, cap label sets, only exemplar on key histograms."),
    qa("MTTR levers senior owns?","Correlation links from alerts, runbook first page, drill cadence, verify queries."),
    qa("Retention answering GDPR deletion in logs?","Crypto-shredding per-user keys or purge jobs by id; audit cold retention balanced with law."),
    qa("Cost incident: log bill triples overnight. First moves?","Top talkers by service/GB, kill debug leak, check new label, tier retention."),
    qa("Choose for edge fleet with poor links?","Local spool (Fluent Bit), store-and-forward, compressed batches, local tail-sample."),
   ],
   "challenges":[
    chal("Cardinality incident game day","Inject a user_id label in staging. Detect and quantify series growth, remove the label, add a recording rule and CI allowlist.",["Per-user analytics move to log body fields."],"Series back to baseline; guardrail blocks recurrence in CI.","About 3 h. Skill: cost governance."),
    chal("Privacy redaction audit","Plant canary secrets/PII across services. Prove scrubbing at source and collector, fix masks, rerun until zero hits.",["Authorization header and SQL params are classic leaks."],"Zero canary hits in indexes; CI gate merged.","About 2.5 h. Skill: privacy engineering."),
   ],
   "systemDesign":[
    design("Observability platform for 50 services",["OTel defaults, shared fields, collector per cluster, Loki/Tempo base, OpenSearch opt-in, APM opt-in with guardrails.","Golden path stack with context tiers and chargeback by volume/series."]),
    design("Regulated logging architecture",["Audit store hash-chained and locked; debug JSON sampled; roles split; retention per class.","Two pipelines, one app emit contract, different stores."]),
   ],
   "redFlags":["One hot retention tier for everything","Telemetry can block user requests","No deletion story for personal data in logs"],
   "proTips":["Name the bill driver before the tool","Show the shed order under load: debug first, errors last"]},
 ]
}
dump("src/data/interviewPrep.json",ip)
print("wrote quizzes+interview (shell schema)")
