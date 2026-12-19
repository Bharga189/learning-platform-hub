import json

def P(t): return {"type": "p", "text": t}
def H(t): return {"type": "h", "text": t}
def CODE(lang, caption, code, note=None):
    d = {"type": "code", "lang": lang, "caption": caption, "code": code}
    if note is not None:
        d["note"] = note
    return d
def SHELL(caption, linux, windows): return {"type": "code", "lang": "bash", "caption": caption, "linux": linux, "windows": windows}
def CALL(variant, t): return {"type": "callout", "variant": variant, "text": t}
def LIST(items): return {"type": "list", "ordered": False, "items": items}

def TERM(welcome, cwd_l, cwd_w, cmds):
    out = []
    for c in cmds:
        d = {"name": c[0], "description": c[0], "linux": c[1], "windows": c[2], "output": c[3]}
        if len(c) > 4: d["note"] = c[4]
        out.append(d)
    return {"welcome": welcome, "cwd": {"linux": cwd_l, "windows": cwd_w}, "commands": out}

def MOD(mid, title, cat, plain, analogy, mins, tags, expl, dtitle, dcap, dsteps, static, examples, good, avoid, abase, arows, refs, terminal):
    return {
        "id": mid, "title": title, "category": cat, "plainSummary": plain, "analogy": analogy,
        "estimatedMinutes": mins, "tags": tags, "explanation": expl,
        "diagram": {"engine": "animated-svg", "title": dtitle, "caption": dcap,
                    "steps": [{"label": s[0], "detail": s[1]} for s in dsteps], "staticFrame": static},
        "examples": [{"title": e[0], "lang": e[1], "code": e[2], "explain": e[3], "output": e[4]} for e in examples],
        "useCases": {"good": good, "avoid": [{"when": a[0], "instead": a[1], "why": a[2]} for a in avoid]},
        "alternatives": {"baseline": abase, "rows": [
            {"approach": r[0], "pros": r[1] if isinstance(r[1], list) else [r[1]], "cons": r[2] if isinstance(r[2], list) else [r[2]], "performance": r[3], "ecosystem": r[4], "bestFor": r[5]} for r in arows]},
        "references": [{"title": r[0], "url": r[1], "kind": r[2]} for r in refs],
        "terminal": terminal,
    }

def dump(path, obj):
    with open(path, "w", encoding="utf-8") as f:
        json.dump(obj, f, indent=2, ensure_ascii=False)
        f.write("\n")
    print("wrote", path)
