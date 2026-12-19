# Audit Rubric

## Severity

| Severity | Definition | Effect |
| --- | --- | --- |
| **Blocker** | The platform is broken or teaches something false. Missing data file, invalid JSON, unbuilt/broken build, invented API in a code sample, placeholder content in a module, `eval`/`new Function` in a terminal that runs learner input. | Cannot ship. Must fix before any polish. |
| **Major** | A learner hits a real defect: deep links 404 after refresh, progress lost on reload, quiz points at a module that does not exist, a required module section is empty, storage crashes in private mode, a diagram has no controls, a command has no Windows form, terminal specs exist but no console component renders them. | Fix in this pass. |
| **Minor** | Degrades quality without blocking: thin reference list, missing `--json` docs, unbalanced tier sizes, a table with only one row, dense sentences, missing analogy, thin terminal command list. | Fix if cheap; otherwise record. |

The script deducts 15 / 7 / 2 points per blocker / major / minor from 100.

## Grade bands

| Score | Grade | Meaning |
| --- | --- | --- |
| 90–100 | A | Shippable as-is |
| 80–89 | B | Ship after minors are noted |
| 70–79 | C | Majors present; fix before publishing |
| 60–69 | D | Structure works, content or UX is not trustworthy |
| < 60 | F | Blockers present; likely unusable |

## Dimensions and weights

| Dimension | Weight | What it covers | How to judge |
| --- | --- | --- | --- |
| Content accuracy | 25 | Code correctness, API currency, claim defensibility | Run/read samples; check version-sensitive APIs against official docs |
| Curriculum completeness | 20 | All six sections per module, tier maturity, capstone completeness, anti-use-cases | Script finds omission; you judge depth |
| Learner clarity | 15 | Plain-English summary, useful analogy, defined jargon, short sentences, no assumed knowledge in Tier 1 | Script flags density/omissions; you read the first module of each tier |
| Data integrity | 10 | JSON validity, unique stable IDs, quiz→module links, storage key stability | Script |
| Interaction correctness | 15 | Hash routing, base path, persistence, export/import, search, OS toggle, working console | Script for structure; manual for behavior |
| Accessibility and motion | 10 | Reduced-motion fallback, keyboard controls, contrast, focus, live terminal output | Script + manual |
| Delivery readiness | 5 | Build script, deploy workflow, README, reproducible local dev | Script |

## Manual checks that carry the most weight

1. **Run one code sample per tier.** Languages: compile it. Services: run the shown command against the documented version flag. Frameworks: check against the installed major version. A snippet that cannot work is a blocker even if everything else is perfect.
2. **Check version claims.** If `meta.documentedVersion` is 1.83 but a sample uses a feature from 1.90, that is a major.
3. **Read one diagram spec.** `diagram.steps` must each describe a *different state*. Three steps that restate "the request is sent" are filler — flag as major.
4. **Check IDs survived regeneration.** Compare `curriculum.json` ids against the storage keys in use. Any id churn means silent progress loss on update — blocker for an "update" request.
5. **Cold-load a deep link** on the built output, not just in dev (`npx serve dist`, then open `/#/tier/deep/<moduleId>`). Dev-mode-only routing is the single most common false pass.
6. **Read one Tier 1 module as the target learner.** If the first paragraph uses a term the module never defines, that is a clarity deduction even when the content is correct. Check that `plainSummary` is jargon-free and the analogy admits where it breaks.
7. **Run the console in both OS modes.** Type a command, press Tab, use Up/Down, send garbage input, and switch OS. The prompt, paths, and commands must change; unknown input must not throw. Then confirm a command block's "Run in browser" actually opens the console rather than only copying.
8. **Paste a Windows command into PowerShell** (or verify against Microsoft docs if no Windows host). `export FOO=bar`, `/dev/null`, and `curl -fsSL … | sh` are the usual failures that pass a Linux-only review.

## Canonical schema summary

Use this only when the generator skill's `content-schemas.md` is not available.

```
curriculum.json
  meta: { topic, slug, documentedVersion, generatedAt }
  tiers[3]: { id, title, level, summary, assumes, modules[] }
    modules[4-6]: { id, title, plainSummary, analogy, estimatedMinutes, tags[],
                    explanation: block[],          // p | h | code | callout | list | table | analogy
                    diagram: { engine, title, caption, steps[3-6], staticFrame },
                    examples[>=1]: { title, lang, code, explain },
                    terminal: { welcome, cwd: {linux, windows},
                                commands[3-8]: { name, description, linux, windows, output, note? } },
                    useCases: { good[], avoid[>=1] },
                    alternatives: { baseline, rows[2-3] },
                    references[3-6]: { title, url, kind } }
  // shell code blocks: { type: 'code', lang: 'bash', linux, windows } instead of code

commands: string (only if identical on every OS) |
          { label, linux, windows, output?, note? }

quizzes.json
  quizzes[]: { id, tier, title, moduleIds[resolve in curriculum], questions[6-12] }
    questions[]: { id, type: mcq|multi|code-output|scenario, prompt, options,
                   answerIndex|answerIndices, explanation, difficulty, tags }

interviewPrep.json
  levels[3]: { id: junior|mid|senior, title, summary, qa[8-15],
               challenges[2-4]: { title, statement, hints[], solution, lang, complexity },
               systemDesign[2-3], redFlags[], proTips[] }

e2eProject.json
  meta, overview, architecture, prerequisites[], steps[]: { n, title, commands[], files[], explain },
  tree, config[], deploymentChecklist[], failures[], extensions[]
```

## Report discipline

- Every deduction cites a file and, where possible, a module id or a quoted line.
- Distinguish "checked and passed" from "not checked". Silently skipped checks inflate the grade.
- If the build was not run, say so in the report — a compiled-looking app is not a passing build.
