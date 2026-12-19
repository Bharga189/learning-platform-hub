# App Architecture — static, zero-backend

## Repository layout

```text
<topic-slug>-learning-platform/
├── README.md                  # setup, local dev, deploy
├── package.json
├── vite.config.js             # base: './'
├── index.html
├── public/
├── src/
│   ├── main.jsx
│   ├── App.jsx                # HashRouter + layout
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── ModuleViewer.jsx
│   │   ├── AnimatedDiagram.jsx
│   │   ├── BrowserTerminal.jsx
│   │   ├── CommandBlock.jsx
│   │   ├── QuizEngine.jsx
│   │   ├── InterviewHub.jsx
│   │   └── ProgressDashboard.jsx
│   ├── data/
│   │   ├── curriculum.json
│   │   ├── e2eProject.json
│   │   ├── quizzes.json
│   │   └── interviewPrep.json
│   └── styles/
│       └── globals.css
└── .github/workflows/deploy.yml
```

Vanilla variant: same tree, `src/` becomes plain `.js` modules with a tiny hash router (~40 lines) and no build step — `index.html` at the root, open it directly. Prefer this when the user wants a single droppable artifact.

## Routing

Hash routing only. GitHub Pages serves `404.html` for unknown paths, which breaks History API routes on refresh.

- Routes: `#/` dashboard · `#/tier/:tierId/:moduleId` · `#/capstone` · `#/quiz/:quizId` · `#/interview/:levelId` · `#/search`
- `vite.config.js` needs `base: './'` so assets resolve when hosted under `/<repo>/`.
- Deep links must render correctly on a cold load, not only after in-app navigation. Verify by opening the built `#/tier/deep/<id>` URL directly.

## State

Three stores, all `localStorage`, all versioned keys:

| Key | Shape | Purpose |
| --- | --- | --- |
| `lp:progress:v1` | `{ [moduleId]: "todo" \| "in-progress" \| "done", updatedAt }` | module status |
| `lp:quiz:v1` | `{ [quizId]: { best: number, attempts: [{ at, score, total, missed: string[] }] } }` | score history + weak areas |
| `lp:prefs:v1` | `{ theme: "dark" \| "light", reducedMotion: boolean }` | UI prefs |

Rules:
- Read once on mount, write on change; mirror to React state so two tabs converge on `storage` events.
- Never throw if storage is unavailable (Safari private mode, disabled storage): fall back to in-memory and show a non-blocking banner.
- Export writes a single JSON `{ version, exportedAt, progress, quiz, prefs }`; import validates `version` and merges — newer `updatedAt` wins, never silently drops local progress.

Use `assets/useProgress.js` as the basis; it handles the storage guard, tab sync, and export/import.

## Components

**Sidebar** — collapsible tier groups, per-tier progress bar (`done / total`), overall mastery ring, status dot per module, active-route highlight, filter input that narrows modules live. Collapse state persists.

**ModuleViewer** — renders the `explanation` block array to semantic HTML, leading with `plainSummary` in a larger intro style and `analogy` in a distinct aside. Mounts `AnimatedDiagram`, renders examples with copy buttons, the anti-use-cases block, the trade-off table (horizontally scrollable on mobile), references, the `terminal` panel, and status controls. Also renders prev/next within the tier.

**BrowserTerminal** — an interactive, fake shell that shows the learner what a command does without installing anything. Contract:

```js
<BrowserTerminal
  spec={module.terminal}     // { welcome, cwd: { linux, windows }, commands[] }
  os={os}                    // 'linux' | 'windows', persisted in lp:prefs:v1
  onOsChange={setOs}
  initialCommand={pendingCommand}  // set by a "Run in browser" button
/>
```

Behavior:
- One OS toggle at the top of the panel and of every command block; changing it re-renders all prompts, paths, and commands. Sync the choice into prefs so it survives navigation.
- Input is matched against the *current OS* command text. `help` lists authored commands, `clear` empties the screen, Up/Down walk history, Tab completes. Unknown input gets a helpful line ("Not in this lesson — try `help`"), never a crash.
- Print the authored `output` plus the optional `note`. Output is static text; do not simulate a filesystem or execute anything. **No `eval`, no `new Function`, no `fetch`, no `child_process`.**
- Mount lazily / keep the bundle small; this is one component, not a terminal emulator dependency.
- Announce output through an `aria-live="polite"` region; the input has a real `<label>`; every button is a `<button>` with visible focus.

**CommandBlock** — renders a `code` block that has `linux`/`windows` as tabs (persisted OS choice), a copy button for the visible variant, and a "Run in browser" button that embeds the command's `output` into the module terminal, switching to the terminal panel and focusing its input. If a block has only `code`, render it normally with copy only. Do not invent behavior: a "Run" button that only copies is a lie; either it opens the console or it is absent.

Command-object variants (`{ label, linux, windows, output }`) in the capstone and prerequisites use the same `CommandBlock` tabs — one OS-switch state for the whole app.

**AnimatedDiagram** — see the asset. Contract: `{ title, caption, steps[], staticFrame }` plus optional `render` for topic-specific visuals. Controls: Play, Pause, Step, Reset, step indicator, speed. `prefers-reduced-motion` → static frame by default with an explicit opt-in to animate.

**QuizEngine** — one question at a time; no instant scoring before submission for `multi`; per-question feedback with explanation after submit; final score screen with missed-concept list and a link back to the relevant module. Persist best score. Shuffle question and option order at render, never mutate the source JSON.

**InterviewHub** — level tabs, collapsible answers, tag filter, "hide all answers" toggle for self-testing, progress over the Q&A bank.

**ProgressDashboard** — overall mastery %, per-tier bars, quiz best scores, weak areas (aggregated `missed` tags), resume-where-you-left-off, export/import buttons, reset (with confirm).

**Search** — client-side over a prebuilt index: module titles, explanation text, code captions, tags, interview questions. Debounce 120 ms. Highlight matches; group results by type. Must work with ~200KB of content without a search library.

## Accessibility and UI

- Both themes via CSS custom properties on `:root[data-theme]`; no flash on reload (set the theme in an inline script in `index.html` before paint).
- Focus visible on every control; diagrams operable by keyboard.
- Code blocks: monospace, horizontal scroll, copy button with a live-region announcement.
- Terminal panels: labelled input, `aria-live` output, no focus trap, no autofocus that steals scroll on mount. Long output scrolls inside the panel, not the page.
- Plain-language aside: `plainSummary` uses body text at a slightly larger size, not decorative italics; `analogy` is a bordered note, clearly marked as an analogy so it is not mistaken for the formal definition.
- Respect `prefers-reduced-motion` globally in CSS *and* default diagrams to static.
- Mobile: sidebar becomes a slide-over with a backdrop; tables scroll; nothing overflows horizontally.

## Build and hosting

- `npm run build` → `dist/`. Commit nothing from `dist/`.
- Deploy via `.github/workflows/deploy.yml` (asset) targeting GitHub Pages, or point Netlify/Vercel/Cloudflare Pages at the repo with build command `npm run build` and output dir `dist`.
- README documents local dev (`npm i && npm run dev`), build, and the exact hosting steps for at least GitHub Pages plus one other host.
