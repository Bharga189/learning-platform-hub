import re

EXTRA = {
    "gen_basic.py": [
                ("OpenTelemetry documentation", "https://opentelemetry.io/docs/", "docs"),
        ("12-Factor App - Logs", "https://12factor.net/logs", "docs"),
        ("Kubernetes - Logging architecture", "https://kubernetes.io/docs/concepts/cluster-administration/logging/", "docs"),
        ("OpenTelemetry semantic conventions - logs", "https://opentelemetry.io/docs/specs/semconv/general/attributes/", "docs"),
        ("Prometheus documentation", "https://prometheus.io/docs/introduction/overview/", "docs"),
    ],
    "gen_advanced.py": [
        ("OpenTelemetry logs", "https://opentelemetry.io/docs/concepts/signals/logs/", "docs"),
        ("Grafana Loki documentation", "https://grafana.com/docs/loki/latest/", "docs"),
        ("Prometheus documentation", "https://prometheus.io/docs/", "docs"),
        ("OpenTelemetry documentation", "https://opentelemetry.io/docs/", "docs"),
        ("OpenTelemetry - choosing a backend", "https://opentelemetry.io/docs/concepts/signals/", "docs"),
    ],
    "gen_deep.py": [
        ("W3C Trace Context", "https://www.w3.org/TR/trace-context/", "docs"),
        ("Prometheus documentation", "https://prometheus.io/docs/introduction/overview/", "docs"),
        ("OTel collector architecture", "https://opentelemetry.io/docs/collector/", "docs"),
        ("OWASP Logging Cheat Sheet", "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html", "docs"),
        ("Google SRE Book - Incident response", "https://sre.google/sre-book/incident-response/", "docs"),
    ],
}

for fname, extras in EXTRA.items():
    path = "scripts/" + fname
    lines = open(path, encoding="utf-8").read().splitlines()
    # Reference lists are single lines of tuples starting with ' [("'
    # containing https:// and ending with '],'
    hits = []
    for i, line in enumerate(lines):
        s = line.strip()
        if s.startswith('[("') and "https://" in s and s.endswith("],"):
            hits.append(i)
    print(fname, "ref lists found:", len(hits), "extras:", len(extras))
    assert len(hits) == len(extras), (fname, len(hits), len(extras))
    for idx, extra in zip(hits, extras):
        title, url, kind = extra
        line = lines[idx]
        ins = ',("%s","%s","%s")' % (title, url, kind)
        # insert before the closing '],'
        pos = line.rfind("],")
        lines[idx] = line[:pos] + ins + line[pos:]
    open(path, "w", encoding="utf-8").write("\n".join(lines) + "\n")

print("refs fixed")
