# Microservices — Three-Tier Learning Platform

A self-contained, static learning platform for microservices in many languages. No backend, no database, no accounts: progress, quiz scores, and preferences live in `localStorage`.

## What is inside

- **Three tiers, fifteen modules.**
  - *Basic* introduces what a service is, request-versus-event communication, SQL versus NoSQL per service, Podman containers, and health, config, and logs.
  - *Advanced* covers service design principles, architecture patterns (saga, outbox, CQRS, event sourcing), Kafka events with Redis distributed locking, API gateway and config server, and resilience with timeouts, retries, and circuit breakers.
  - *Deep* goes inside Kubernetes reconciliation, consistency and idempotency, Kafka offsets and Redis leases under failure (including fencing tokens), polyglot contracts with gRPC, and observability with failure drills.
- **Multi-language code.** Java (Spring Boot), Go, and Node appear where each fits best, sharing contracts through protobuf/OpenAPI and one observability shape.
- **Animated diagrams.** Each module has a step-through diagram with Play, Pause, Step, and Reset, plus a static frame for reduced motion.
- **Per-module terminal.** Every command ships in a Linux and a Windows form and plays in an in-browser simulator with authored output. Nothing runs for real.
- **Three quizzes** — 24 questions with explanations, covering the tiers.
- **A three-level interview bank** — 10 questions, 2 coding challenges, and 2 system-design prompts per level.
- **An eight-step capstone** — a polyglot shop: Java orders (PostgreSQL plus outbox) and payments, Go stock over gRPC, Node notify with a MongoDB read model and a Redis-locked nightly job, one gateway, and Kubernetes manifests with probes.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
```

Windows PowerShell: the same commands work. Use `npm.cmd` only if script execution blocks `npm.ps1`.

No environment variables are required.

## Deploy

`.github/workflows/deploy.yml` builds on every push to `main` and publishes `dist/` to GitHub Pages. `vite.config.js` sets `base: "./"`, so the build works from a sub-path such as `/<repo>/`. Routing is hash-based, so deep links work on a static host without a rewrite rule.

Alternative hosts: Netlify and Vercel both build with `npm run build` and publish `dist/`. Cloudflare Pages does the same.

## Project structure

```text
microservices-learning-platform/
├── index.html
├── vite.config.js          # base: './'
├── package.json
├── scripts/                # data generators and validate.py
└── src/
    ├── App.jsx             # hash router and layout
    ├── components/         # sidebar, module viewer, terminal, quiz, interview, capstone
    ├── lib/                # store, search, hash route, OS toggle
    └── data/
        ├── curriculum.json     # assembled from tier-*.json at generation time
        ├── quizzes.json
        ├── interviewPrep.json
        └── e2eProject.json     # capstone
```

## Regenerating data

Data files are authored by the scripts in `scripts/` (`gen_basic.py`, `gen_advanced.py`, `gen_deep.py`, `gen_rest.py`, `gen_capstone.py`). Run them, assemble `curriculum.json` from the tier files, then run `python scripts/validate.py`.
