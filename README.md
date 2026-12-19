# Learning Platform Skills for Agents

Two portable [Agent Skills](https://agentskills.io/specification):

- **`learning-platform-generator`** — turns any technical topic into a complete static learning platform: three curriculum tiers, interactive animated diagrams, per-module quizzes, an interview-prep hub, `localStorage` progress tracking, an end-to-end capstone, and GitHub Pages deploy config.
- **`learning-platform-auditor`** — grades an existing platform against a weighted rubric, runs a dependency-free static scan for broken data, placeholder content, lost progress, bad routing, and missing accessibility, then repairs what it finds.

The generator was derived from `automated_learning_system_generator_skill.md`, split into a lean `SKILL.md` plus reference files so it loads cheaply and scales to arbitrary topics.

## Install into any project

Copy the skill folder into the agent's skills directory:

```bash
# Codex / Freebuff / Copilot style
mkdir -p /path/to/project/.agents/skills
cp -r .agents/skills/learning-platform-generator .agents/skills/
cp -r .agents/skills/learning-platform-auditor .agents/skills/

# Claude Code style — same two folders into .claude/skills/
```

Nothing else is needed — no build, no dependencies. Point any project at it and invoke it by name or by asking for an interactive course on a topic.

## Use it

> "Build a learning platform for Kubernetes."
> "Generate an interactive Rust course with quizzes and interview prep."
> "Grade this platform and fix whatever is blocking the build."
> "Add a Deep-tier module on Tokio's scheduler to the existing platform."

The agent loads `SKILL.md`, reads the references it needs, and generates or repairs the site.

## Contents

### `learning-platform-generator`

| Path | Purpose |
| --- | --- |
| `SKILL.md` | Entry point: frontmatter, inputs, 5-phase workflow, non-negotiables |
| `references/curriculum-architecture.md` | 3-tier definitions, mandatory 6-section module schema, capstone and interview structure |
| `references/content-schemas.md` | Exact JSON shapes for `curriculum`, `e2eProject`, `quizzes`, `interviewPrep` |
| `references/app-architecture.md` | Repo layout, hash routing, storage keys, component contracts, accessibility |
| `references/quality-gates.md` | Pre-delivery checklist (no stubs, build passes, deep links, reduced motion) |
| `assets/deploy-gh-pages.yml` | GitHub Pages deployment workflow |
| `assets/AnimatedDiagram.jsx` | Step-through animation engine with Play/Pause/Step/Reset and reduced-motion fallback |
| `assets/useProgress.js` | Versioned `localStorage` store with cross-tab sync and JSON export/import |

### `learning-platform-auditor`

| Path | Purpose |
| --- | --- |
| `SKILL.md` | Audit-then-repair workflow: locate, scan, rubric, report, fix, re-verify |
| `references/audit-rubric.md` | Severity definitions, weighted scorecard, grade bands, manual checks |
| `references/remediation-playbook.md` | One fix recipe per defect code, with the traps to avoid |
| `scripts/audit.mjs` | Zero-dependency static scanner; markdown or `--json`, exit 1 on blockers |
| `assets/report-template.md` | Audit report format with a verification table |

Run the scanner directly:

```bash
node .agents/skills/learning-platform-auditor/scripts/audit.mjs .
```

The `assets/` files and `scripts/audit.mjs` are working code, not sketches — drop them into a generated project's `src/` and wire them up, or run the scanner as-is.

## Customising

- **Different stack:** the workflow is stack-agnostic. `references/app-architecture.md` describes the vanilla HTML/CSS/JS variant for zero-build artifacts.
- **Deeper or shallower:** change `DEPTH_SCOPE` (default 5 modules per tier).
- **More question types:** extend `references/content-schemas.md` first, then the `QuizEngine` component — the data shape is the contract.
