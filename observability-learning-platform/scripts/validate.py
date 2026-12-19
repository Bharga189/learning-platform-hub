import json

c = json.load(open("src/data/curriculum.json", encoding="utf-8"))
mods = [m for t in c["tiers"] for m in t["modules"]]
print("modules:", len(mods))
for m in mods:
    assert m["plainSummary"] and m["analogy"]
    assert len(m["explanation"]) >= 4, m["id"]
    assert len(m["diagram"]["steps"]) >= 3 and m["diagram"]["staticFrame"], m["id"]
    assert m["examples"] and m["useCases"]["good"] and m["useCases"]["avoid"], m["id"]
    assert len(m["alternatives"]["rows"]) >= 2 and len(m["references"]) >= 3, m["id"]
    for row in m["alternatives"]["rows"]:
        assert isinstance(row["pros"], list) and isinstance(row["cons"], list), m["id"]
    cmds = m["terminal"]["commands"]
    assert len(cmds) >= 3 and all(x["linux"] and x["windows"] and x["output"] for x in cmds), m["id"]
q = json.load(open("src/data/quizzes.json", encoding="utf-8"))["quizzes"]
ids = {m["id"] for m in mods}
for quiz in q:
    assert all(i in ids for i in quiz["moduleIds"]), quiz["id"]
    assert len(quiz["questions"]) == 8, quiz["id"]
    for qq in quiz["questions"]:
        assert 0 <= qq["answerIndex"] < len(qq["options"]) and qq["explanation"]
iv = json.load(open("src/data/interviewPrep.json", encoding="utf-8"))["levels"]
for lv in iv:
    assert len(lv["qa"]) == 10 and len(lv["challenges"]) == 2 and len(lv["systemDesign"]) == 2, lv["id"]
    assert all(ch["complexity"] for ch in lv["challenges"])
cap = json.load(open("src/data/e2eProject.json", encoding="utf-8"))
assert len(cap["steps"]) == 8
for s in cap["steps"]:
    assert s["files"] and s["terminal"]["commands"], s["n"]
    assert all(x["linux"] and x["windows"] and x["output"] for x in s["terminal"]["commands"])
blob = json.dumps({"c": c, "q": q, "iv": iv, "cap": cap}).lower()
for bad in ["todo", "lorem", "placeholder word found"]:
    assert bad not in blob, bad
print("ALL CHECKS PASS")
