# Rust — Three-Tier Learning Platform

A self-contained, static learning platform for Rust. No backend, no database, no accounts: progress, quiz scores, and preferences live in `localStorage`.

## What is inside

| Tier | Modules |
| --- | --- |
| Basic | Ownership and borrowing · Cargo and the toolchain · Structs, enums, matching · Result, Option, error propagation |
| Advanced | Traits and dispatch · Lifetimes in practice · Threads, Send/Sync · Async and Tokio |
| Deep | Monomorphization and MIR/codegen · Drop order and Pin · Unsafe and memory layout · Macros |
| **Tokio track** | Runtime and scheduling · Tasks and structured concurrency · Channels and backpressure · select! and cancellation · Testing and observability |

The Tokio track is a specialisation track rather than a fourth tier: it assumes the Advanced tier and goes deeper on one runtime. Tracks live in `curriculum.json` under `tracks` and share the module schema, so they render through the same viewer, progress tracking, and search.

Plus a capstone (`loglens`, a log-processing CLI), four quizzes (24 questions with explanations), and a three-level interview bank with coding challenges and system-design prompts.

Every module has: a detailed explanation, an interactive step-through diagram with Play / Pause / Step / Reset, runnable code examples, use cases **and anti-use-cases**, a trade-off table, and references.

## Local development

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

## Build

```bash
npm run build      # emits dist/
npm run preview    # serves dist/ locally
```

The build uses `base: './'`, so it works from any sub-path — repository pages, forks, or preview deploys.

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
│   └── SearchResults.jsx
├── data/                  # curriculum, capstone, quizzes, interview prep
├── lib/
│   ├── store.js           # versioned localStorage store, export/import
│   ├── useHashRoute.js
│   ├── groups.js          # tiers + tracks as one ordered list
│   └── search.js
└── styles/globals.css
```

## Data

All content lives in `src/data/*.json`. Module `id`s are stable because progress is keyed on them — do not rename an id without a migration. Export progress from the dashboard before switching machines.

A track is a group with `isTrack: true` and the same `modules` array as a tier. Add one by appending to `curriculum.tracks`; the sidebar, dashboard, search, and quiz engine pick it up without code changes. Track module ids use a `t` prefix (`t1-…`) to stay distinct from tier ids.

## Accessibility

- Every diagram has Play / Pause / Step / Reset and keyboard controls (Space, arrow keys).
- `prefers-reduced-motion` defaults diagrams to a static, fully labelled frame.
- Both themes meet contrast requirements and focus is visible throughout.

## Content policy

Code samples target Rust 1.83, edition 2021, and no external crates except `tokio`/`reqwest` where async is the subject. Claims about performance are qualitative; measure before quoting numbers.
