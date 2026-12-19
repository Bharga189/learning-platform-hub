# Remediation Playbook

One recipe per finding code emitted by `scripts/audit.mjs`. Each states the symptom, the correct fix, and the trap to avoid.

---

## `data/missing-file`
**Fix:** create the missing JSON with the full schema. Never create an empty `{}` to silence the check — the app will render blank pages, which is worse than a visible failure.
**Trap:** adding the file but leaving `modules: []`.

## `data/parse-error`
**Fix:** read the reported line, repair the JSON (usually a trailing comma or an unescaped quote inside `code`). Multi-line code belongs in a JSON string with `\n`, not raw newlines.
**Trap:** "fixing" it by rewriting the file from memory and losing authored content. Diff first.

## `data/missing-meta`
**Fix:** add `meta.topic`, `meta.slug`, `meta.documentedVersion`, `meta.generatedAt`. `documentedVersion` matters — it is what makes stale samples detectable later.

## `tier/count`
**Fix:** three tiers with 4–6 modules each. If a tier has 2 modules, it is mislabeled — merge it upward rather than inventing filler to hit the count.

## `module/missing-section`
**Fix:** write the missing section. Priority order if time-boxed: examples → anti-use-cases → references → alternatives → diagram.
**Trap:** generating a diagram that has no state transitions. A diagram with fewer than 3 distinct steps is still a missing section.

## `module/duplicate-id` / `module/bad-id`
**Fix:** ids follow `"<tierInitial><n>-<slug>"` (e.g. `b1-ownership`). For duplicates, keep the first and rename the second — **and** update every `quizzes[].moduleIds` reference in the same edit.
**Trap:** renaming ids in an existing deployed platform without migrating storage. If the platform is live, ship this loader shim instead:

```js
const ID_MIGRATIONS = { "old-id": "new-id" }; // append, never rewrite history
const raw = JSON.parse(localStorage.getItem("lp:progress:v1") ?? "{}");
const migrated = Object.fromEntries(
  Object.entries(raw).map(([id, v]) => [ID_MIGRATIONS[id] ?? id, v])
);
localStorage.setItem("lp:progress:v1", JSON.stringify(migrated));
```

## `placeholder/content`
**Fix:** replace with real content or delete the module. `TODO`, `TBD`, `lorem ipsum`, `...` used as a value, and `example content` all count.
**Trap:** replacing prose with machine-generated filler that reads plausibly but is wrong. Accuracy beats volume — a shorter true module passes.

## `ref/url`
**Fix:** replace `example.com`, `localhost`, and dead links with the primary source (official docs, spec/RFC, source file). Verify each link resolves before closing the finding.
**Trap:** dead links returned by a search result. Open them.

## `quiz/orphan-module`
**Fix:** point `moduleIds` at an existing module, or add the module. A quiz that links nowhere loses the "review the concept" loop.

## `quiz/no-explanation`
**Fix:** write the rule the question tests. "Because B is correct" is not an explanation.

## `interview/thin-bank` / `interview/missing-complexity`
**Fix:** fill to 8+ Q&A per level, and state time *and* space complexity on every challenge.

## `content/missing-plain-summary` / `content/missing-analogy` / `content/dense-prose` / `content/condescending-prose`
**Fix:** add `plainSummary` as one sentence with no topic jargon, then an `analogy` that ends by naming where it stops matching. For dense prose, split sentences over ~30 words and define the term instead of naming it twice. Delete "simply"/"obviously" — replace with the actual explanation.
**Trap:** rewriting the module into marketing copy. Clarity is fewer ideas per sentence, not fewer facts; keep the caveats and the precise terms.

```json
"plainSummary": "A container is a sealed box holding an app and everything it needs to run.",
"analogy": "Like a lunchbox packed for one person: the app carries its own tools. The analogy stops at the kernel — containers still share the host's kernel."
```

## `content/commands-not-dual-os`
**Fix:** give the command a real Windows form in PowerShell. Convert the syntax, not just the wrapper:

| Linux | Windows (PowerShell) |
| --- | --- |
| `export FOO=bar` | `$env:FOO = "bar"` |
| `chmod +x run.sh` | `icacls run.ps1 /grant "$env:USERNAME:(RX)"` (or run `powershell -File`) |
| `curl -fsSL url \| sh` | `iwr -useb url \| iex` (only for a source the lesson already trusts) |
| `/dev/null` | `$null` |
| `rm -rf dir` | `Remove-Item -Recurse -Force dir` |
| `a && b` | `a; if ($?) { b }` |
| `./tool` | `.\tool.exe` or `& .\tool` |

**Trap:** appending "(use WSL on Windows)" instead of a Windows command. That is not a Windows form; the audit will keep flagging it.

## `terminal/no-specs` / `terminal/no-component` / `terminal/thin` / `terminal/no-output`
**Fix:** add a `terminal` block to each module with 3–8 commands (`name`, `description`, `linux`, `windows`, authored `output`), then render it with the generator's `assets/BrowserTerminal.jsx`. Commands must be the ones the prose teaches, not a generic toy shell.
**Trap:** shipping a terminal whose output is `TODO` or invented. Learners notice immediately; write the output they would actually see, including the version line.

## `terminal/no-capstone-console`
**Fix:** attach a `terminal` spec to each capstone step that has commands, using the same commands and their real output.

## `terminal/unsafe-exec`
**Fix:** delete `eval`/`new Function` and match input against the authored command list instead. This is a blocker: a terminal that evaluates learner text is an XSS surface even in a static app. Keep it a lookup table.
**Trap:** "sandboxing" `eval` with a regex allowlist. Regexes are bypassable; remove the execution path.

## `terminal/no-live-region`
**Fix:** mark the scrollback `role="log"` and `aria-live="polite"`, and give the input a real accessible name.

## `app/no-build-script`
**Fix:** add `"build": "vite build"` (or the stack's equivalent) plus `"dev"`. Without it, deploy and verification both fail.

## `app/browser-router`
**Fix:** switch to `HashRouter`. On GitHub Pages, `BrowserRouter` + a refresh on a deep route returns 404 — the SPA fallback file is not deployed by the default Pages action.
```jsx
import { HashRouter, Routes, Route } from "react-router-dom";
```
**Trap:** switching the router but leaving absolute asset paths. Both fixes are needed together.

## `app/vite-base`
**Fix:** `base: './'` in `vite.config.js` so assets resolve under `/<repo>/`.
**Trap:** setting `base: '/repo-name/'` — it breaks forks and preview deploys. Relative is correct here.

## `a11y/reduced-motion`
**Fix:** both layers — the CSS media query *and* the JS default. In `AnimatedDiagram`, `usePrefersReducedMotion()` should return the static frame and expose an explicit opt-in to animate. CSS alone leaves the timer running.

## `a11y/diagram-controls`
**Fix:** Play, Pause, Step, Reset plus a step indicator and keyboard handling (Space toggles, arrows step). A diagram that only autoplays cannot be read at a learner's pace.

## `store/unguarded-localstorage`
**Fix:** wrap every access, falling back to an in-memory map when storage throws (Safari private mode, blocked cookies). A crash on load is a blank app.
```js
const available = (() => {
  try { localStorage.setItem("__p", "1"); localStorage.removeItem("__p"); return true; }
  catch { return false; }
})();
```
**Trap:** `try { … } catch {}` around a write but bare `getItem` on read — both paths throw.

## `store/no-export-import`
**Fix:** implement a versioned envelope `{ version: 1, exportedAt, progress, quiz, prefs }`. On import, validate `version` and **merge by `updatedAt`** — replacing local progress with a stale backup destroys the learner's work.

## `deploy/missing-workflow`
**Fix:** copy `.github/workflows/deploy.yml` from the generator skill's `assets/`. Confirm `path:` matches the actual build output directory.

## `docs/readme`
**Fix:** document install, dev, build, and deploy steps that are copy-pasteable and current for this repo.

---

## Ordering and scope

1. Blockers that stop the app from running or are unsafe (`parse-error`, `missing-file`, `no-build-script`, `terminal/unsafe-exec`).
2. Silent data loss (`browser-router`, `vite-base`, `store/*`, id churn).
3. Learning defects (`placeholder/content`, `ref/url`, `module/missing-section`, `content/commands-not-dual-os`).
4. Clarity and console gaps (`content/dense-prose`, `content/missing-plain-summary`, `terminal/*`).
5. Polish (`interview/thin-bank`, `docs/readme`).

Fix in place with the smallest diff. Do not refactor the component tree to fix a JSON field. After each batch, re-run the audit so the score reflects the change and regressions surface immediately.
