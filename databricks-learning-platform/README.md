# Databricks — Three-Tier Learning Platform

A self-contained, static learning platform for Databricks (a cloud data platform built on Apache Spark). No backend, no database, no accounts: progress, quiz scores, and preferences live in `localStorage`.

## What is inside

| Tier | Modules |
| --- | --- |
| Basic | What Databricks is · Workspace, notebooks, and compute · Spark DataFrames and SQL · Delta Lake tables |
| Advanced | Unity Catalog and security · Auto Loader and ingestion · Declarative pipelines and jobs · MERGE, table layout, and cost |
| Deep | Spark execution internals · Delta Lake internals and concurrency · Streaming state and CDC · Testing, CI/CD, and operations |

Plus a capstone (OrdersLake, a tested daily orders pipeline deployed with a Databricks Asset Bundle), three tier quizzes (18 questions with explanations), and a three-level interview bank with challenges and system-design prompts.

Every module has: a plain-English summary and analogy, a detailed explanation, an interactive step-through diagram with Play / Pause / Step / Reset, real examples, use cases **and anti-use-cases**, a trade-off table, references, and an in-browser command console with Linux and Windows variants.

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
│   ├── BrowserTerminal.jsx# in-page command simulator (Linux + Windows)
│   ├── QuizEngine.jsx     # shuffled options, per-question feedback
│   ├── InterviewHub.jsx   # Q&A, challenges, design prompts
│   ├── ProgressDashboard.jsx
│   ├── Capstone.jsx
│   └── SearchResults.jsx
├── data/                  # curriculum, capstone, quizzes, interview prep
├── lib/
│   ├── store.js           # versioned localStorage store, export/import
│   ├── useHashRoute.js
│   ├── groups.js          # tiers as one ordered list
│   └── search.js
└── styles/globals.css
```

## Data

All content lives in `src/data/*.json`. Module `id`s are stable because progress is keyed on them — do not rename an id without a migration. Export progress from the dashboard before switching machines.

The terminal is a simulator. It matches the commands authored in each module and prints authored output; it never runs code on your machine.

## Accessibility

- Every diagram has Play / Pause / Step / Reset and keyboard controls (Space, arrow keys).
- `prefers-reduced-motion` defaults diagrams to a static, fully labelled frame.
- Both themes meet contrast requirements and focus is visible throughout.

## Content policy

Version claims match a December 2026 snapshot: Databricks Data Intelligence Platform, including serverless and classic compute, Delta Lake, Unity Catalog, Lakeflow Declarative Pipelines, and Databricks Asset Bundles. Databricks is a managed service that changes often. Check the official documentation before you rely on a specific UI label or setting. Examples use standard PySpark, Databricks SQL, and the Databricks CLI. Cloud console and workspace setup steps are not run live in the simulator.
