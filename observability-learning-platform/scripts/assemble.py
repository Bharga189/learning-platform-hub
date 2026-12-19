import json, sys
sys.path.insert(0, 'scripts')
from helper import dump

TITLES = {
    "basic": "Basic \u2014 Signals, First Logs, Metrics and Traces",
    "advanced": "Advanced \u2014 Approaches, Pipelines, Tools, and Choosing",
    "deep": "Deep \u2014 Correlation, Cost, Sampling, Privacy, and Drills",
}

parts = []
meta = None
for name in ["tier-basic.json", "tier-advanced.json", "tier-deep.json"]:
    d = json.load(open("src/data/" + name, encoding="utf-8"))
    if meta is None:
        meta = d["meta"]
    for tier in d["tiers"]:
        tier["title"] = TITLES.get(tier["id"], tier.get("label", tier["id"]))
    parts.extend(d["tiers"])

dump("src/data/curriculum.json", {"meta": meta, "tiers": parts})
print("assembled tiers:", [t["id"] + ":" + str(len(t["modules"])) for t in parts])
