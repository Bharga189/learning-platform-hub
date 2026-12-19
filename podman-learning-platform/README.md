# Podman — Three-Tier Learning Platform

A self-contained, static learning platform for Podman. No backend, no database, no accounts: progress, quiz scores, and preferences live in `localStorage`.

## What is inside

| Tier | Modules |
| --- | --- |
| Basic | What Podman is and why it has no daemon · Images and the container lifecycle · Volumes and networking · Pods, Kubernetes YAML, and Compose |
| Advanced | Rootless containers and user namespaces · systemd, Quadlet, and auto-update · Containerfiles, builds, and registries · Hardening, secrets, and observability |
| Deep | OCI runtimes, conmon, and the process tree · Rootless networking internals · The API and compatibility socket · Debugging storage, cgroups, SELinux, and DNS |
| Kubernetes with kind (track) | From `podman kube generate` to portable YAML · kind clusters on Podman · Deploying Podman-built images into kind · Hybrid local/CI workflows |

Plus a capstone (`notesd`, a rootless Quadlet-managed notes service), four quizzes (24 questions with explanations), and a three-level interview bank with practical challenges and system-design prompts.

The Kubernetes track is optional: it sits alongside the three tiers, carries its own quiz, and is scored separately in the dashboard.

Every module has: a detailed explanation, an interactive step-through diagram with Play / Pause / Step / Reset, runnable examples, use cases **and anti-use-cases**, a trade-off table, and references.

## Local development

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

The examples are all Podman shell or Containerfile code. Running the site does not require Podman, but working through the commands does.

## Build

```bash
npm run build      # emits dist/
npm run preview    # serves dist/ locally
```

The build uses `base: './'`, so it works from any sub-path — repository pages, forks, or preview deploys.

## Zero-build variant

`zero-build/index.html` is the whole platform in a single file. React, the curriculum data, and the stylesheet are inlined, so it needs no build step, no `node_modules`, no server, and no network access: double-click it, or drop it on any static host. Hash routes such as `index.html#/tier/deep/d1-oci-runtimes` deep-link the same way.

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
│   └── SearchResults.jsx
├── data/                  # curriculum, capstone, quizzes, interview prep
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

All content lives in `src/data/*.json`. Module `id`s are stable because progress is keyed on them — do not rename an id without a migration. Export progress from the dashboard before switching machines.

The curriculum is three tiers with four modules each, plus a `curriculum.tracks` entry for Kubernetes and kind. Tracks share the module schema (`isTrack: true` only changes the badge and the dashboard label), so they appear in the sidebar, dashboard, search, and quiz engine without code changes. Adding another track is a data-only change: four to six modules, then a quiz whose `tier` matches the track `id`.

## Accessibility

- Every diagram has Play / Pause / Step / Reset and keyboard controls (Space, arrow keys).
- `prefers-reduced-motion` defaults diagrams to a static, fully labelled frame.
- Both themes meet contrast requirements and focus is visible throughout.

## Content policy

Commands target Podman 5.x on Linux, with macOS/Windows notes where `podman machine` applies. Rootless is treated as the default. Performance claims are qualitative; measure on your own host before quoting numbers. Kubernetes appears only through the kind track: manifest hand-off, a local cluster, image loading, and CI. Cluster administration — upgrades, HA control planes, cloud networking — is out of scope.
