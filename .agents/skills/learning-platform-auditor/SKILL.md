---
name: learning-platform-auditor
description: Audits, grades, and repairs an existing generated learning platform (from the learning-platform-generator skill or any equivalent static course site). Runs a zero-dependency static scan for schema violations, placeholder content, dense or jargon-heavy prose, missing plain-English summaries, POSIX-only commands with no Windows form, missing or unsafe in-browser terminals, broken module-ID integrity, missing quiz links, unguarded localStorage, non-hash routing, wrong Vite base path, missing accessibility fallbacks, and absent deploy config, then scores the site against a weighted rubric and fixes the defects it finds. Use when asked to review, grade, QA, validate, harden, extend, or debug an interactive learning platform, course site, or tutorial app; also when a generated platform fails to build, deep-link, or persist progress.
compatibility: Node 18+, no dependencies. Read-only scan by default; remediation edits files in the target project. No network access required.
metadata:
  version: "1.1"
  mode: audit-and-repair
  pairs-with: learning-platform-generator
---

# Learning Platform Auditor

Grade an existing platform, then repair it. Two distinct modes — keep them separate, in this order:

- **Audit mode** (read-only): produce an evidence-backed score. Never edit during an audit.
- **Repair mode** (explicitly requested or after the audit): fix defects with the smallest change that works.

If the user says "review", "grade", "QA", or "check" — audit only, then offer repairs. If they say "fix", "harden", or "update" — audit, fix, re-audit.

## Phase 1 — Locate and identify

1. Find the project root: the directory containing `package.json`, or `index.html` for the zero-build variant.
2. Identify the stack: Vite+React, another bundler, or plain static files. This decides which checks apply — do not report a missing `vite.config.js` on a plain-HTML project.
3. Locate the data: `src/data/curriculum.json` normally; otherwise search for `curriculum.json`.
4. If the project was produced by `learning-platform-generator`, the canonical shapes live at `../learning-platform-generator/references/content-schemas.md` and the delivery bar at `../learning-platform-generator/references/quality-gates.md`. Read them rather than guessing the schema. If absent, use the schema summary in `references/audit-rubric.md`.

## Phase 2 — Automated scan

Run from the project root, pointing at the project (or at `.`):

```bash
node .agents/skills/learning-platform-auditor/scripts/audit.mjs .           # markdown report, exit 1 on blockers
node .agents/skills/learning-platform-auditor/scripts/audit.mjs . --json    # machine-readable findings
```

The script is read-only and dependency-free. It checks JSON parsing, required fields per module, tier counts, module-ID uniqueness and quiz cross-references, placeholder text, reference URLs, routing mode, Vite `base`, diagram controls, reduced-motion support, localStorage guards, deploy workflow, and build script presence. It also measures prose density (`content/dense-prose`), missing plain summaries and analogies, POSIX-only commands with no Windows form, incomplete terminal specs, missing terminal components, and `eval`/`Function` in a terminal.

The OS-parity check is heuristic: it flags commands containing POSIX-only constructs (`sudo`, `apt`, `chmod`, `export`, `/dev/null`, `$(…)`, `./script.sh`, …). A plain `npm install` is correctly treated as cross-platform. Do not treat a clean scan as proof every Windows command is right — read the Tier 1 install module yourself.

Treat its output as evidence, not as the verdict — it cannot judge whether content is *true*.

## Phase 3 — Manual rubric

Read `references/audit-rubric.md` and score the dimensions the script cannot:

- **Technical accuracy** — sample at least one module per tier and run or verify the code samples. Stale or invented APIs are blockers regardless of how polished the page looks.
- **Depth honesty** — does Tier 3 actually reach internals, or is it Tier 2 with harder words? Does Tier 1 avoid unearned jargon?
- **Diagram value** — does each animation show a mechanism the prose cannot, or does it restate the heading?
- **Anti-use-cases** — "when not to use this" present and specific, with the alternative named.
- **Trade-off credibility** — real competitors, specific claims, no marketing copy.
- **Learner clarity** — sample the first module of each tier. Is `plainSummary` genuinely jargon-free? Does the analogy earn its place, and does it say where it breaks? Are terms defined on first use, and are sentences short enough to follow once? A Tier 1 module that opens with unexplained internals is a clarity defect even if every word is true.
- **OS parity** — open the Tier 1 install module and the capstone. Can a Windows learner follow every step in PowerShell without WSL, or are they told to "adjust as needed"? Check env vars, paths, `curl`, and chained commands.
- **Console value** — type the first command in a module terminal. Does it produce the authored output, does `help` work, does switching OS change the prompt and commands, and does an unknown command fail gracefully? A dead "Run" button is worse than no button.
- **Interview quality** — answers checkable, not "it depends" without the dependency.

Record evidence (file, module id, quoted line) for every deduction. A grade without evidence is not a grade.

## Phase 4 — Report

Use `assets/report-template.md`. Include: overall grade, per-dimension table, findings sorted by severity with locations, and a short "what I did not verify" section. State which commands actually ran and their result — never report an unrun build as passing.

## Phase 5 — Repair

Follow `references/remediation-playbook.md`. Non-negotiable constraints while repairing:

- **Never change module `id`s.** Progress is stored in `localStorage` keyed by them; renaming silently wipes every learner's history. If an id must change, ship a migration map that rewrites stored keys on load.
- **Never change storage keys** (`lp:progress:v1`, `lp:quiz:v1`, `lp:prefs:v1`) without a migration path.
- **Fix content, don't outsource it.** Replacing a thin module with a "generated later" stub trades one defect for a worse one.
- **Preserve authored voice.** Repairing a schema violation is not license to rewrite prose.
- **Smallest change first.** A missing `try/catch` does not justify rewriting the store.

Order of work: blockers → majors → minors. Fix all blockers before touching polish.

## Phase 6 — Re-verify

1. Re-run the audit script — the score must rise and no new findings may appear.
2. Run the real build (`npm run build`) if the stack has one. Capture the exit status; do not pipe it through a filter that hides failure.
3. Re-check the specific behaviors you touched: deep link on cold load, reload persistence, export/import round trip, and — for terminal or command edits — the OS toggle plus one command in each shell.
4. If you rewrote prose for clarity, re-read it against the module's `plainSummary`: same claim, same caveats, no new jargon.
5. Report what passed, what failed, and what could not be run.

## Reference map

| File | Read when |
| --- | --- |
| `references/audit-rubric.md` | Phase 3 — scoring dimensions, weights, severity definitions |
| `references/remediation-playbook.md` | Phase 5 — fix recipe per defect code |
| `scripts/audit.mjs` | Phase 2 and 6 |
| `assets/report-template.md` | Phase 4 |
