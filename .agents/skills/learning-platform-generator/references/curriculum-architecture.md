# Curriculum Architecture — the 3-Tier Model

## Why three tiers

Learners bounce between two failure modes: a course that stops at `hello world`, or one that starts at compiler internals. The tier split makes the escalation explicit and lets a returning user skip ahead honestly — a mid-level developer sits in Tier 2, not at the bottom.

Tiers are **cumulative**, not exclusive. Tier 2 assumes Tier 1 vocabulary; Tier 3 assumes Tier 2 experience. Name that assumption in each tier intro so readers can self-place.

## Language baseline (applies to every tier)

Write for a capable reader who has never touched this technology. Difficulty comes from the *idea*, not from the sentence.

- Start each module with `plainSummary` — one sentence, no jargon, that a non-user would understand ("A container is a tiny sealed box that holds an app and everything it needs to run.").
- Follow it with `analogy` (1–2 sentences) before the mechanism, and name the point where the analogy breaks. Analogy first, precision second.
- Define a term the first time it appears, inline: "a namespace (a private view of the system's names)". Re-define in Tier 1 even if it feels obvious.
- One idea per paragraph, 2–4 sentences. Above ~30 words in a sentence, split it. Prefer verbs to abstract nouns.
- Show the smallest working thing before the full feature. "Run this, see that" beats a feature tour.
- State the caveat after the simple rule, never before it: "Use X here. It fails when Y."
- Do not write "simply", "just", or "obviously" — if it were obvious the module would not exist.
- Pictures of code carry comments in the same plain voice, explaining *why* the line exists.

---

---

## Tier 1 — Basic (Foundations)

Goal: after Tier 1 the learner can install, run, and read the topic's code without a guide.

Cover:
- The mental model / core abstraction — what the thing *is*, in one paragraph a smart colleague would accept.
- Installation, version managers, project scaffolding, and the smallest working example.
- Syntax, primitives, and the type/shape system (for languages) or the resource/auth model (for services).
- The standard project layout and config files, and which ones are load-bearing.
- The 5 beginner pitfalls that are actually common — not "forgot a semicolon".

Do not put performance tuning or internals here. Do not spend a module on history.

Tier 1 install and scaffold commands are where dual-OS support matters most: every `docker run`, `cargo new`, `export PATH=…`, and file-path example needs its PowerShell counterpart. Assume a Windows learner with no WSL.

## Tier 2 — Advanced (Production & Architecture)

Goal: after Tier 2 the learner can ship and operate the thing in a real system.

Cover:
- Design patterns actually used in real codebases, with the trade-off each one buys.
- Performance: where the cost model actually lives, how to measure, what the usual wins are.
- State/data/memory management, concurrency or lifecycle as applicable.
- Testing: unit, integration, and the one end-to-end test worth writing.
- Security: the default-unsafe things, secret handling, the common CVE class.
- Observability: what to log, what to alert on.

Prefer "here is the measurement, here is the optimization" over performance folklore.

## Tier 3 — Deep (Internals & Mastery)

Goal: after Tier 3 the learner can debug what nobody else can debug, and extend the technology.

Cover:
- Under-the-hood mechanics: compiler/interpreter stages, bytecode, runtime scheduling, event loop phases, memory layout and GC, protocol wire format, consensus, or scheduler internals — whichever the topic has.
- Edge cases and failure modes that only appear at scale or under adversarial input.
- Source-level concepts: the specific files/modules in the real implementation that implement what was described abstractly, named accurately.
- Building an extension, plugin, custom middleware, or contributor-level patch.

Cite the real implementation honestly. If the internals have changed recently, say which version the description matches.

---

## Module count and ordering

- 4–6 modules per tier. Fewer means the tier is mislabeled; more means you are padding.
- Every module ships a `terminal` spec with 3–8 commands, each in Linux and Windows form, so the learner can try the lesson without installing anything.
- Order within a tier by dependency, not by perceived difficulty.
- Every tier ends with a module that composes the previous ones.
- A module must be readable in 10–20 minutes. If a single concept needs more, split it — but do not split to hit a count.

## Blueprint output format

Produce this before writing JSON:

```text
TOPIC: <name>  |  STACK: <stack>  |  MODULES: <n> per tier

Tier 1 — Basic
  1.1 <title>            diagram: <concept shown>
  1.2 ...
Tier 2 — Advanced
  2.1 ...
Tier 3 — Deep
  3.1 ...
Capstone: <one-line project>
Quizzes: <which modules, how many questions each>
Interview Prep: <n> Q&A per level, <n> live-coding, <n> system design
```

Then check the blueprint against the completeness bar below.

---

## Mandatory module schema

Every module, in every tier, contains all six sections. A missing section is a bug, not a style choice.

### 1. Detailed explanation
`plainSummary` (one jargon-free sentence) and `analogy` (with its limit), then a structured technical breakdown with subheadings, inline code, and fenced code blocks with a language tag. Lead with the mechanism, then the syntax, then the gotcha. Any shell block carries `linux` and `windows` variants, not one OS plus a note.

### 2. Graphical representation with animation
An interactive diagram that shows *how* it works — data flow, allocation over time, lifecycle states, request/response, scheduling. Must have Play/Pause/Step/Reset. `prefers-reduced-motion` gets a static frame with the same labels. A diagram that only restates the heading is filler; the diagram must show something the prose cannot.

### 3. Real-time examples
Copy-pasteable, realistic snippets: an actual handler, an actual migration, an actual CLI invocation. Not `foo`/`bar`, not a toy `add(a, b)`. Every snippet states what it does and what output/behavior to expect. CLI snippets show both OS forms (or a `commands` array with `linux` and `windows`), and the result is authored in the terminal spec so the learner can run it in-page.

### 4. Use cases — and anti-use cases
Where the technology earns its keep in industry, and explicitly **when not to use it**, with the alternative to pick instead. The anti-use-case section is what separates a course from marketing.

### 5. Alternatives and trade-offs
A table comparing the topic against 2–3 real alternative approaches, with columns: Approach · Pros · Cons · Performance · Ecosystem/Maturity · Best for. Fill it with specific, defensible claims (bundle size, latency class, licensing, maintenance status).

### 6. References
3–6 links to official documentation, specifications/RFCs, source code, or authoritative deep dives. Prefer primary sources. No dead or invented URLs.

---

## Capstone (End-to-End Project)

One project that touches Tier 1 setup, Tier 2 architecture, and at least one Tier 3 concept.

Include:
- An animated architecture diagram of the finished system.
- Prerequisites and the exact commands that create the skeleton — `{ label, linux, windows }` per command.
- Full source for each file, in build order, with the reasoning for each step.
- A terminal spec per step so every scaffold command is runnable in the browser.
- Folder tree of the finished project.
- Config and environment files, with secrets kept out of the repo.
- A deployment checklist and a "how I would extend this" section.
- Three deliberate failure scenarios and how to diagnose them.

Scope it to something a single learner can finish in a weekend. A capstone that needs a paid cluster is not a capstone.

---

## Interview prep structure

Three levels — Junior, Mid, Senior/Staff — each with:
- **Q&A bank**: 8–15 questions with concise high-signal answers behind a "Show answer" toggle. Answers say the thing, then the caveat.
- **Live coding / practical challenges**: problem statement, hints, optimal solution, and time/space or complexity analysis.
- **System design prompts**: how the topic fits a large system, with the constraints that drive the decision.
- **Red flags and pro tips**: what interviewers actually probe for, and the specific mistakes that end a round.

Answers must be checkable. "It depends" without naming what it depends on is not an answer.
