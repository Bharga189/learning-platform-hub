# Angular — Three-Tier Learning Platform

A self-contained, static learning platform for Angular 22. No backend, no database, no accounts: progress, quiz scores, and preferences live in `localStorage`.

## What is inside

- **Three tiers, four modules each.** Basic covers components, signals, services and DI, and routing. Advanced covers HTTP with `resource()` and `httpResource`, Signal Forms, change detection and zoneless apps, and testing with Vitest. Deep covers the Ivy renderer, the injector tree, the compiler and SSR, and the signal graph.
- **Animated diagrams.** Each module has a step-through diagram with Play, Pause, Step, and Reset, plus a static frame when the reader prefers reduced motion.
- **Per-module terminal.** Every command ships in a Linux and a Windows form and plays in an in-browser console with authored output. Nothing is executed for real.
- **Three tier quizzes** — 24 questions with an explanation for every answer.
- **A three-level interview bank** — junior, mid, and senior questions, coding challenges, and system-design prompts.
- **A capstone** — `pulse`, an issue tracker built with signals, `httpResource`, Signal Forms, a dependency-free Node API, and a GitHub Pages workflow.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
```

No environment variables are required.

## Deploy

`.github/workflows/deploy.yml` builds on every push to `main` and publishes `dist/` to GitHub Pages. `vite.config.js` sets `base: "./"`, so the build also works from a sub-path such as `/<repo>/`. Routing is hash-based, so every deep link works on a static host without a rewrite rule.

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
│   └── SearchResults.jsx
├── data/                  # curriculum, capstone, quizzes, interview prep
├── lib/
│   ├── store.js           # versioned localStorage store, export/import
│   ├── useHashRoute.js
│   ├── groups.js          # tiers (and optional tracks) as one ordered list
│   └── search.js
└── styles/globals.css
scripts/
└── merge-curriculum.mjs   # rebuilds curriculum.json from the tier files
```

## Data

All content lives in `src/data/*.json`. `curriculum.json` is assembled from `tier-basic.json`, `tier-advanced.json`, and `tier-deep.json`. Edit the tier files and run:

```bash
node scripts/merge-curriculum.mjs
```

Module `id`s are stable because progress is keyed on them. Do not rename an id without a migration. Export progress from the dashboard before switching machines.

Content targets Angular 22 (June 2026). Code samples use standalone components, signal inputs and outputs, `httpResource`, Signal Forms, and zoneless change detection with `OnPush` as the default. RxJS appears where a stream is the right tool; NgModules appear only as legacy context.
