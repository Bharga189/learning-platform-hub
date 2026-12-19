# Learning Platform Audit — <topic>

**Project:** `<path>`
**Stack:** Vite + React / vanilla static / other
**Audited:** <date>
**Score:** <score> / 100 — **Grade <A–F>**
**Findings:** <n> blockers · <n> majors · <n> minors

## Dimensions

| Dimension | Weight | Score | Basis |
| --- | --- | --- | --- |
| Content accuracy | 25 | /25 | <sampled modules, what was run vs read> |
| Curriculum completeness | 20 | /20 | <sections present, tier maturity> |
| Learner clarity | 15 | /15 | <plain summary, analogy, jargon, sentence length> |
| Data integrity | 10 | /10 | <script results> |
| Interaction correctness | 15 | /15 | <routing, persistence, export/import, console> |
| Accessibility & motion | 10 | /10 | <controls, reduced motion, keyboard, live output> |
| Delivery readiness | 5 | /5 | <build, deploy, docs> |

## Blockers

1. `<code>` — <message> — `<file>` — **Fix:** <one line>

## Majors

1. …

## Minors

1. …

## Manual findings

- **Accuracy:** <module id> — <what is wrong and the evidence>
- **Clarity:** <module id> — <unexplained term, dense paragraph, analogy that misleads>
- **Commands:** <which command, which OS, what fails>
- **Console:** <what was typed, what happened, OS toggle result>
- **Depth:** <does Tier 3 reach internals, or is it Tier 2 relabeled?>
- **Diagrams:** <which diagrams show a mechanism vs restate the heading>
- **Interview quality:** <sample answer assessment>

## Verification

| Check | Command | Result |
| --- | --- | --- |
| Static audit | `node .agents/skills/learning-platform-auditor/scripts/audit.mjs .` | <score / exit code> |
| Build | `npm run build` | <pass / fail / not run> |
| Deep link on built output | `npx serve dist` → `/#/tier/deep/<id>` | <pass / fail / not run> |
| Reload persistence | manual | <pass / fail / not run> |
| Export → import round trip | manual | <pass / fail / not run> |
| Console: command + help + bad input | manual | <pass / fail / not run> |
| OS toggle (prompt, paths, commands) | manual | <pass / fail / not run> |
| Windows command spot-check | PowerShell / MS docs | <pass / fail / not run> |

## Not verified

- <e.g. no browser available, so runtime behavior unconfirmed>
- <e.g. samples read but not executed>

## Recommended next step

<Ship / fix blockers then ship / rewrite the Deep tier — one sentence, with the reason>
