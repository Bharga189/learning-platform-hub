# NoSQL Databases — Three-Tier Learning Platform

A self-contained, static learning platform for NoSQL databases (document, key-value, wide-column, and graph stores). No backend, no database, no accounts: progress, quiz scores, and preferences live in `localStorage`.

## What is inside

| Tier | Modules |
| --- | --- |
| Basic | What NoSQL is and when to use it · Document stores: MongoDB CRUD and queries · Key-value stores: Redis data structures and caching · CAP theorem and consistency models |
| Advanced | Data modeling and denormalization · Sharding and partitioning · Replication and failover · Indexing and query performance |
| Deep | Storage engines: B-trees and LSM trees · Wide-column stores: Cassandra internals · Graph databases: Neo4j and Cypher · Transactions and consistency patterns in NoSQL |

Plus a capstone (TaskFlow, a polyglot Node API using MongoDB and Redis), three tier quizzes (24 questions with explanations), and a three-level interview bank with challenges and system-design prompts.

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

Version claims match a December 2026 snapshot (MongoDB 8, Redis 8, Cassandra 5, Neo4j 5). Examples use stable APIs and commands. NoSQL systems change frequently. Check the official documentation before you rely on a command, a flag, or a version claim. The database commands shown in the lessons are simulated in the browser terminal and were not run against live stores by this site.
