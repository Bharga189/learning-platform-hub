# Design Patterns — Three-Tier Learning Platform

A self-contained, static learning platform for design patterns and design principles in Java. No backend, no database, no accounts: progress, quiz scores, and preferences live in `localStorage`.

## What is inside

- **Three tiers, fifteen modules.** Basic covers SOLID, cohesion, and the first creational patterns. Advanced covers strategy and template method, observer and command, decorator, adapter, and proxy, and repository plus dependency boundaries. Deep has two parts. Three category deep dives cover creational, behavioral, and functional style. Four judgment modules cover state, composite, and visitor, patterns inside the JDK and Spring, refactoring toward a pattern, and overengineering.
- **Category labels.** Every module carries one category: principles, creational, behavioral, structural, architecture, functional, or cross-cutting. The sidebar shows the label under each title, and the module header shows it as a chip.
- **Animated diagrams.** Each module has a step-through diagram with Play, Pause, Step, and Reset, plus a static frame for readers who prefer reduced motion.
- **Per-module terminal.** Every command ships in a Linux and a Windows form and plays in an in-browser console with authored output. Nothing is executed for real.
- **Four quizzes** — 32 questions with an explanation for every answer. Three cover the tiers, and one covers the deep category modules.
- **A three-level interview bank** — 12 questions per level, coding challenges, and design prompts. Junior covers factory and builder rules, mid covers sealed dispatch and observer safety, and senior covers functional style and where the imperative shell lives.
- **A nine-step capstone** — `orderdesk`, a JDK-only pricing and approval engine that uses builder, strategy, decorator, chain of responsibility, repository, and constructor injection with no framework. The last step adds `RuleBook` (a named rule factory with a functional pipeline) and `OrderEvents` (an observer bus that survives a broken listener). The capstone code compiles with `javac -Xlint:all`, and both plain-Java test classes pass on the local JDK.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
```

No environment variables are required.

## Deploy

`.github/workflows/deploy.yml` builds on every push to `main` and publishes `dist/` to GitHub Pages. `vite.config.js` sets `base: "./"`, so the build works from a sub-path such as `/<repo>/`. Routing is hash-based, so deep links work on a static host without a rewrite rule.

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
├── merge-curriculum.mjs   # rebuilds curriculum.json from the tier files
└── check-data.mjs         # zero-dependency data check
```

## Data

All content lives in `src/data/*.json`. `curriculum.json` is assembled from `tier-basic.json`, `tier-advanced.json`, and `tier-deep.json`. Edit the tier files and run:

```bash
node scripts/merge-curriculum.mjs
node scripts/check-data.mjs
```

Module `id`s are stable because progress is keyed on them. Do not rename an id without a migration. Export progress from the dashboard before switching machines.

Content targets Java 25. Code samples use records, sealed interfaces, pattern matching for switch, lambdas, and `ServiceLoader`, and avoid frameworks in the domain layer. Pattern names follow the GoF vocabulary, with notes where modern Java changes the trade-off.
