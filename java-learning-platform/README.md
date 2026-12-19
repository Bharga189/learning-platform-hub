# Java — Three-Tier Learning Platform

A self-contained, static learning platform for Java. No backend, no database, no accounts: progress, quiz scores, and preferences live in `localStorage`.

## What is inside

| Tier | Modules |
| --- | --- |
| Basic | Lambdas and functional interfaces · Streams, collectors, and `Optional` · Java 9–11: modules, `var`, and the HTTP client · Java 12–17: switch expressions, text blocks, records, sealed types |
| Advanced | Pattern matching and record patterns · Virtual threads · Collections and stream evolution · Security, finalization, and removals |
| Deep | Class loading, bytecode, and the JIT · Memory, garbage collection, and profiling · Concurrency internals (JMM, executors, virtual threads) · Reflection, modules, and foreign memory |

Plus a capstone (`notesd`, a zero-dependency notes API built with the JDK), one quiz per tier (24 questions with explanations), and a three-level interview bank with practical challenges and system-design prompts.

Every module has: a detailed explanation, an interactive step-through diagram with Play / Pause / Step / Reset, runnable examples, use cases **and anti-use-cases**, a trade-off table, and references.

## Local development

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

The examples are Java source and JDK shell commands, shown in both Linux and Windows form. Running the site does not require a JDK, but working through the commands does.

## Build

```bash
npm run build      # emits dist/
npm run preview    # serves dist/ locally
```

The build uses `base: './'`, so it works from any sub-path — repository pages, forks, or preview deploys.

## Zero-build variant

`zero-build/index.html` is the whole platform in a single file. React, the curriculum data, and the stylesheet are inlined, so it needs no build step, no `node_modules`, no server, and no network access: double-click it, or drop it on any static host. Hash routes such as `index.html#/tier/deep/d2-memory-and-garbage-collection` deep-link the same way.

```bash
npm run build:standalone   # regenerates zero-build/index.html from src/
```

The file is generated, not hand-edited — change `src/` and re-run the script. Regeneration uses the `esbuild` that ships with Vite, so there is no extra dependency. Progress still uses `localStorage`, and the app falls back to in-memory state with a visible banner when storage is blocked (for example, some browsers on `file://`).

## Deploy

### GitHub Pages

1. Push the repository to GitHub with `main` as the default branch.
2. In **Settings → Pages**, set the source to **GitHub Actions**.
3. Push to `main`. `.github/workflows/deploy.yml` builds and publishes `dist/`.

### Netlify / Vercel / Cloudflare Pages

Point the project at this repository and set:

- Build command: `npm run build`
- Output directory: `dist`

No environment variables are required.

## Project structure

```text
src/
├── main.jsx
├── App.jsx                # hash router and layout
├── components/
│   ├── Sidebar.jsx        # tier navigation with per-tier progress
│   ├── ModuleViewer.jsx   # renders the six module sections
│   ├── AnimatedDiagram.jsx# step-through engine, reduced-motion aware
│   ├── QuizEngine.jsx     # shuffled options, per-question feedback
│   ├── InterviewHub.jsx   # Q&A, challenges, design prompts
│   ├── ProgressDashboard.jsx
│   ├── Capstone.jsx
│   ├── VersionGuide.jsx   # Java 18 to 25 release guide
│   └── SearchResults.jsx
├── data/                  # curriculum, capstone, quizzes, interview prep, releases
├── lib/
│   ├── store.js           # versioned localStorage store, export/import
│   ├── useHashRoute.js
│   ├── groups.js          # tiers (and optional tracks) as one ordered list
│   └── search.js
└── styles/globals.css
scripts/
└── build-standalone.mjs   # inlines the app into zero-build/index.html
zero-build/
└── index.html             # generated single-file variant (no toolchain needed)
```

## Data

All content lives in `src/data/*.json`. `curriculum.json` is assembled from `tier-basic.json`, `tier-advanced.json`, and `tier-deep.json`; edit the tier files and rebuild it, or edit `curriculum.json` directly if you do not use the split.

Module `id`s are stable because progress is keyed on them — do not rename an id without a migration. Export progress from the dashboard before switching machines.

The curriculum is three tiers with four modules each. Tiers share the module schema, so they appear in the sidebar, dashboard, search, and quiz engine without code changes.

`src/data/versions.json` holds the release guide at `#/versions`: every Java release from 18 to 25, with its date, LTS status, JEPs, status tags (final, preview, incubator, deprecated, removed), upgrade notes, and one code sample. Each release has a stable `id` (such as `jdk-21`) that is used as the in-page anchor.

## Accessibility

- Every diagram has Play / Pause / Step / Reset and keyboard controls (Space, arrow keys).
- `prefers-reduced-motion` defaults diagrams to a static, fully labelled frame.
- Both themes meet contrast requirements and focus is visible throughout.

## Content policy

Commands target JDK 25 LTS on Linux, with the Windows form next to every command. Where an API is a preview feature, the module says so and names the release. Performance claims are qualitative; measure on your own host before quoting numbers. Framework stacks (Spring, Quarkus) and application servers are out of scope — the platform covers the language, the libraries, and the JVM.
