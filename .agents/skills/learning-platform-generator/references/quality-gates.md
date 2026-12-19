# Quality Gates — run before declaring done

Append each item's actual result. An unchecked item is reported as a limitation, never as a pass.

## Content

- [ ] Every module has all six sections filled: explanation, animated diagram, real-time examples, use cases **with anti-use-cases**, alternatives table, references.
- [ ] Every module has `plainSummary` (one jargon-free sentence) and `analogy` that names where the comparison stops matching.
- [ ] No paragraph is an unexplained term dump: every topic-specific term is defined inline on first use.
- [ ] Sentences average under ~20 words; no sentence over ~30 unless it is a list. No "simply", "just", or "obviously".
- [ ] The simple rule is stated before its caveat, and a beginner could follow Tier 1 with no prior exposure.
- [ ] No placeholder text anywhere: `TODO`, `TBD`, `lorem`, `foo`, `bar`, `...`, `example.com` as a lesson.
- [ ] Code samples are current for the documented version and idiomatic for the topic. Version-sensitive APIs were checked against official docs.
- [ ] Trade-off tables name real alternatives with specific, defensible claims.
- [ ] Every reference URL loads and is a primary source where one exists.
- [ ] Anti-use-case sections name the alternative to pick instead.
- [ ] Capstone has complete file contents for every step, plus a failure-diagnosis section.
- [ ] Quiz explanations teach the rule, not just restate the answer.
- [ ] Interview answers are checkable; no bare "it depends".

## Commands and the in-browser console

- [ ] Every shell command block and command object has both `linux` and `windows` forms (or is byte-identical on both).
- [ ] The Windows form is real PowerShell/cmd that a Windows learner can paste — not a Linux command plus "use WSL".
- [ ] OS-specific syntax is handled where it differs: env vars, path separators, `curl`/`Invoke-WebRequest`, `rm`/`Remove-Item`, `&&`/`;`.
- [ ] Every module and capstone step has a `terminal` spec with 3+ commands and authored, realistic `output`.
- [ ] A "Run in browser" control exists on command blocks and actually opens/pre-fills the console; it does not merely copy.
- [ ] The console holds no `eval`, `new Function`, `fetch`, or filesystem access; unknown input produces a helpful message instead of an error.
- [ ] Console is usable by keyboard: Tab completion, Up/Down history, labelled input, `aria-live` output, visible focus.
- [ ] Switching OS updates prompts, paths, and command text everywhere in the page, and the choice survives navigation.

## Data integrity

- [ ] All four JSON files parse.
- [ ] Every `moduleIds` reference in `quizzes.json` resolves.
- [ ] Module ids are unique and stable.
- [ ] Each tier has 4–6 modules; each has 6–12 quiz questions.

## App

- [ ] `npm run build` exits 0 with no unresolved imports.
- [ ] `base: './'` set and routing is hash-based.
- [ ] Cold-loading a deep link (`#/tier/<tier>/<module>`) renders the right module.
- [ ] Refresh preserves progress, quiz best scores, theme, and sidebar collapse.
- [ ] Export produces valid JSON; importing that file restores state; import merges rather than clobbers.
- [ ] Search finds a term from a module body, a code caption, and an interview question.
- [ ] Storage-unavailable path does not crash (verify by disabling storage or throwing in a test).
- [ ] Both themes have readable contrast; mobile layout has no horizontal page scroll.
- [ ] Terminal output scrolls inside its panel and does not push the page wide on mobile.
- [ ] `plainSummary` reads as body copy (not decoration) and the `analogy` aside is visually distinct from the formal definition.

## Motion and accessibility

- [ ] Every diagram has Play / Pause / Step / Reset.
- [ ] `prefers-reduced-motion: reduce` shows a static frame by default with matching labels.
- [ ] Diagram controls reachable and operable by keyboard.
- [ ] Focus is visible on links, buttons, and inputs in both themes.

## Delivery

- [ ] `.github/workflows/deploy.yml` present and references the actual build output directory.
- [ ] README covers local dev, build, deploy to GitHub Pages, and one alternative host.
- [ ] Report the exact commands run, their results, and what was not verified. Never claim behavior was tested when it was only compiled.
