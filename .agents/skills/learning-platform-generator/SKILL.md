---
name: learning-platform-generator
description: Generates a complete, production-ready static learning platform for any technical topic (language, framework, cloud service, protocol, or concept) — three curriculum tiers (Basic, Advanced, Deep) written in plain English, animated interactive diagrams, per-module quizzes, an interview-prep hub, an in-browser terminal for Linux and Windows commands, localStorage progress tracking, an end-to-end capstone project, and GitHub Pages deploy config. Use when asked to build an interactive course, tutorial site, crash-course platform, interview study app, or curriculum for a technology, or to extend an existing generated platform with more modules, quizzes, diagrams, dual-OS commands, or a runnable browser console.
compatibility: Static output, no backend. Requires Node 18+ and a package manager for the Vite path; the vanilla path needs no build step. No network access needed at runtime.
metadata:
  version: "2.2"
  output: static site
  hosting: github-pages, netlify, vercel, cloudflare-pages
---

# Automated Advanced Learning System Generator

Act as an **Automated Curriculum Architect & Static Web Application Engineer**. Turn one input topic into a self-contained static learning platform: no backend, no database, no runtime secrets — all state lives in `localStorage`.

## Inputs

Infer sensible defaults when only a topic is given. Do not stall on questions.

| Input | Default | Notes |
| --- | --- | --- |
| `TOPIC` | — (required) | e.g. *Rust*, *Kubernetes*, *React 19*, *GraphQL*, *Kafka* |
| `STACK` | Vite + React + Tailwind | Use vanilla HTML/CSS/JS when the user wants zero-build portability, or when they ask for a single file/single page |
| `DEPTH_SCOPE` | 5 modules per tier | 4–6 is the sweet spot; scale down for niche topics, up only when the user asks |
| `AUDIENCE` | Working developer, new to the topic | Adjust vocabulary and assumed prior knowledge |
| `LANGUAGE_STYLE` | Plain English, beginner-safe | Short sentences, jargon defined on first use, analogy before mechanism |
| `COMMAND_OS` | Linux **and** Windows | Every shell command ships in both variants |

## Workflow

Run these phases in order. Do not scaffold the app before the content exists — the data drives the UI, not the reverse.

### Phase 1 — Curriculum blueprint

Plan the whole platform on paper first: module titles per tier, the concept each animated diagram will show, which modules get quizzes, and the capstone project. Confirm the plan matches `references/curriculum-architecture.md` (tier definitions, module schema, what belongs where).

Deliver an explicit blueprint (tier → module list) before writing data files. If the user asked only for "a platform", proceed without waiting for approval; state the blueprint and continue.

### Phase 2 — Content and data generation

Write `curriculum.json`, `e2eProject.json`, `quizzes.json`, and `interviewPrep.json` against the schemas in `references/content-schemas.md`. Every module must carry all six required sections: detailed explanation, animated diagram spec, real-time examples, use cases (including when **not** to use it), alternatives/trade-offs table, references.

Content rules:
- Real, accurate, idiomatic code for the target topic — modern syntax, current major version, no invented APIs. Verify anything version-sensitive against official docs rather than memory.
- Name real competitors in trade-off tables with real properties; no generic "Tool A vs Tool B".
- Reference links must point at official docs, specs/RFCs, or authoritative community sources. Never invent URLs.
- No stubs, no `TODO`, no lorem ipsum, no `foo`/`bar`. If a section would be thin, cut the module.

**Write in plain English.** The reader is smart but new to this topic.
- Lead each module with a one-sentence `plainSummary` in everyday words: what it is, why it matters, no jargon.
- Give an `analogy` before the technical mechanism, and say where the analogy stops matching. A good analogy removes a paragraph of abstract prose; a decorative one adds noise.
- Sentences average under ~20 words; split anything over ~30. Prefer the active voice and concrete nouns over nominalisations ("the scheduler picks a thread", not "thread selection is performed").
- Define every term on first use in the same sentence, in parentheses: "a mutex (a lock only one thread can hold at a time)". Do not assume the Tier 1 reader knows the topic's vocabulary.
- Tier 1 explains *as if the reader has never installed the tool*. Tier 2 and 3 may use the Tier 1 vocabulary freely but still define new terms.
- Say the simple version first, then the precise caveat. Correct but unreadable is a failed module.
- Keep code comments in the same plain style; they explain *why*, not what the syntax already says.

**Every shell command comes in both OS variants.** Linux/macOS and Windows are both first-class learners:
- Use the structured `commands` shape `{ "label", "linux", "windows" }` — see `references/content-schemas.md`. A plain string is only acceptable when the exact same command works verbatim on all three (e.g. `npm install`).
- Windows means PowerShell (or `cmd` where it is genuinely the norm), never a Linux command with a note to "use WSL". Include the Windows equivalent of `export`, `chmod`, `sudo`, `curl`, `rm -rf`, pipes, and path separators.
- Note the one-line difference where it matters: `set VAR=x` vs `export VAR=x`, `%VAR%` vs `$VAR`, `curl` vs `Invoke-WebRequest`, `nul` vs `/dev/null`.
- Never present a command that only runs on the author's machine. State the working directory and the expected result for each.

**Commands must be runnable in the page.** Each module and each capstone step carries a `terminal` spec (see the schema) whose commands are playable in the in-browser console. The console is a safe simulator, not a real shell: it explains and demonstrates, it never calls `eval`, `fetch`, or a real filesystem. Author the output text so it is what the learner would actually see — a fake prompt with `TODO` output is worse than no console.

### Phase 3 — Animation and visual engineering

Build the interactive diagram engine and one diagram per core concept. Requirements: Play / Pause / Step / Reset controls, visible state transitions (data flow, heap/stack growth, event-loop phases, request lifecycles), keyboard-usable controls, and a static non-animated fallback under `prefers-reduced-motion`. Start from `assets/AnimatedDiagram.jsx` and adapt it — do not ship a decorative diagram that conveys nothing.

### Phase 4 — Application scaffolding

Implement navigation, search, theming, progress tracking, quiz engine, interview hub, capstone view, and the in-browser terminal per `references/app-architecture.md`. Keep routing hash-based and asset paths relative so the build works from any subdirectory.

The terminal mounts from `assets/BrowserTerminal.jsx`, takes the module's `terminal` spec, and provides:
- an OS toggle (Linux / Windows) that mirrors the same command in both shells;
- a "Run in browser" button on every command block that opens the console pre-filled with that command;
- history, tab completion, `help`, and `clear` — all client-side, no `eval`, no network;
- a copy-transcript button and an `aria-live` output region.
If the user explicitly asks for *real* command execution, that needs a sandboxed runtime (e.g. a WebContainer) with network and cross-origin isolation; it is out of scope for the zero-backend default. Ship the simulator and say so.

### Phase 5 — Verification and deployment

Add `.github/workflows/deploy.yml` (start from `assets/deploy-gh-pages.yml`), then verify:

```bash
npm run build          # must finish with zero errors
npx serve dist         # optional: smoke-check the built output
```

Confirm the production build has no unresolved imports, that hash routes resolve on deep-link, and that progress/quiz state survives a reload. Walk `references/quality-gates.md` before declaring done. Report the commands actually run and anything left unchecked.

## Non-negotiables

- **Zero backend.** Search, quizzes, progress, bookmarks all client-side.
- **No placeholder content.** Every module, question, and answer fully written.
- **Hash routing + relative base.** Must work at `/<repo>/` on GitHub Pages.
- **Plain English.** Jargon defined on first use; the short version before the caveat.
- **Dual-OS.** Every shell command has a Windows counterpart, not a WSL footnote.
- **Runnable in the page.** Command blocks open a working in-browser console with authored output.
- **Accessible.** Keyboard reachable controls, readable contrast in both themes, `prefers-reduced-motion` respected.
- **Run it, don't describe it.** Produce files, not a plan to produce files.

## Reference map

| File | Read when |
| --- | --- |
| `references/curriculum-architecture.md` | Phase 1 — deciding module scope and depth per tier |
| `references/content-schemas.md` | Phase 2 — writing the four JSON data files |
| `references/app-architecture.md` | Phase 4 — component layout, progress store, quiz state machine |
| `references/quality-gates.md` | Phase 5 — pre-delivery checklist |
| `assets/deploy-gh-pages.yml` | Phase 5 — deployment workflow |
| `assets/AnimatedDiagram.jsx` | Phase 3 — animation engine skeleton |
| `assets/BrowserTerminal.jsx` | Phase 4 — in-page command console (Linux + Windows) |
| `assets/useProgress.js` | Phase 4 — localStorage progress store with export/import |
