#!/usr/bin/env node
/**
 * Static auditor for generated learning platforms.
 *
 *   node scripts/audit.mjs <project-dir> [--json]
 *
 * Read-only. No dependencies. Exit code 1 if any blocker was found.
 */

import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join, resolve, extname, basename } from "node:path";

const SKIP_DIRS = new Set([
  "node_modules", "dist", "build", "out", ".git", ".next", "coverage",
  ".cache", ".vercel", ".netlify", ".turbo", ".svelte-kit",
]);

const RAW_ARGS = process.argv.slice(2);
const JSON_OUT = RAW_ARGS.includes("--json");
const POSITIONAL = RAW_ARGS.filter((a) => !a.startsWith("-"));
const ROOT = resolve(POSITIONAL[0] ?? ".");

const findings = [];
const add = (severity, area, code, message, file = null) =>
  findings.push({ severity, area, code, message, file });

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function walk(dir, out = [], depth = 0) {
  if (depth > 10 || !existsSync(dir)) return out;
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const entry of entries) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      if (entry.name.startsWith(".") && entry.name !== ".github") continue;
      walk(p, out, depth + 1);
    } else {
      out.push(p);
    }
  }
  return out;
}

const rel = (p) => (p ? p.slice(ROOT.length).replace(/^[\\/]/, "") : null);

function readText(p) {
  try {
    return readFileSync(p, "utf8");
  } catch {
    return "";
  }
}

function readJSON(p) {
  try {
    return { ok: true, value: JSON.parse(readFileSync(p, "utf8")) };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);
const asArray = (v) => (Array.isArray(v) ? v : []);

function collectStrings(node, out = []) {
  if (typeof node === "string") out.push(node);
  else if (Array.isArray(node)) node.forEach((v) => collectStrings(v, out));
  else if (isObj(node)) Object.values(node).forEach((v) => collectStrings(v, out));
  return out;
}

const SHELL_LANGS = new Set([
  "bash", "sh", "shell", "zsh", "fish", "powershell", "pwsh", "cmd", "bat", "batch",
]);

// Commands that only work as written on a POSIX shell. A lesson may still use
// them, but it must also author the Windows form.
const POSIX_ONLY = /(?:^|[\s;|&(])(sudo|apt|apt-get|brew|chmod|chown|export|systemctl|rm\s+-rf|mkdir\s+-p|tail\s+-f|which|nano|vim)\b|\$\(|\/etc\/|\/usr\/|\/dev\/null|\.\/[^\s]*|\.sh\b/;

const truncate = (value, n = 64) => {
  const text = String(value).replace(/\s+/g, " ").trim();
  return text.length > n ? `${text.slice(0, n)}…` : text;
};

function proseTexts(blocks) {
  const out = [];
  for (const block of asArray(blocks)) {
    if (!isObj(block)) continue;
    if (!["p", "analogy", "callout"].includes(block.type)) continue;
    if (typeof block.text === "string") out.push(block.text);
  }
  return out;
}

function sentenceStats(text) {
  const flat = String(text).replace(/\s+/g, " ").trim();
  if (!flat) return { count: 0, average: 0, long: 0 };
  const sentences = flat.split(/(?<=[.!?])\s+/).filter(Boolean);
  let words = 0;
  let long = 0;
  for (const sentence of sentences) {
    const n = sentence.split(/\s+/).filter(Boolean).length;
    words += n;
    if (n > 35) long += 1;
  }
  return { count: sentences.length, average: words / sentences.length, long };
}

function checkCommandShape(value, where, file, label) {
  if (typeof value === "string") {
    if (POSIX_ONLY.test(value)) {
      add("major", "content", "content/commands-not-dual-os", `${where} command "${truncate(value)}" is POSIX-only and has no Windows form.`, file);
    }
    return;
  }
  if (!isObj(value)) return;
  const linux = value.linux ?? value.command;
  if (typeof linux !== "string" || !linux.trim()) return;
  if (typeof value.windows !== "string" || !value.windows.trim()) {
    add("major", "content", "content/commands-not-dual-os", `${where} "${label ?? truncate(linux)}" has a Linux form but no Windows form.`, file);
  }
}

const BAD_HOSTS = new Set(["example.com", "example.org", "www.example.com", "localhost", "127.0.0.1", "test.com"]);

function badUrl(url) {
  if (typeof url !== "string" || !url) return "empty URL";
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return "not a valid URL";
  }
  if (!/^https?:$/.test(parsed.protocol)) return `unsupported protocol ${parsed.protocol}`;
  if (BAD_HOSTS.has(parsed.hostname)) return `placeholder host ${parsed.hostname}`;
  return null;
}

/* ------------------------------------------------------------------ */
/* Project discovery                                                   */
/* ------------------------------------------------------------------ */

if (!existsSync(ROOT)) {
  console.error(`Project directory not found: ${ROOT}`);
  process.exit(2);
}

const allFiles = walk(ROOT);
const sourceFiles = allFiles.filter((p) =>
  [".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs", ".html", ".css", ".scss", ".vue", ".svelte"].includes(extname(p))
);
const sourceText = sourceFiles.map((p) => readText(p)).join("\n");
const sourceNames = sourceFiles.map((p) => basename(p).toLowerCase());

const packagePath = join(ROOT, "package.json");
const pkgResult = existsSync(packagePath) ? readJSON(packagePath) : null;
const pkg = pkgResult?.ok ? pkgResult.value : null;
const isVite = sourceFiles.some((p) => basename(p).startsWith("vite.config")) ||
  (pkg && JSON.stringify(pkg.devDependencies ?? {}).includes("vite"));

const dataDir = [join(ROOT, "src", "data"), join(ROOT, "data"), ROOT].find((d) =>
  existsSync(join(d, "curriculum.json"))
) ?? join(ROOT, "src", "data");

/* ------------------------------------------------------------------ */
/* Data checks                                                         */
/* ------------------------------------------------------------------ */

const DATA_FILES = {
  curriculum: "curriculum.json",
  e2e: "e2eProject.json",
  quizzes: "quizzes.json",
  interview: "interviewPrep.json",
};

const data = {};
for (const [key, name] of Object.entries(DATA_FILES)) {
  const p = join(dataDir, name);
  if (!existsSync(p)) {
    add("blocker", "content", "data/missing-file", `Expected data file ${name} not found under ${rel(dataDir) || "project root"}.`, name);
    continue;
  }
  const parsed = readJSON(p);
  if (!parsed.ok) {
    add("blocker", "data", "data/parse-error", `${name} is not valid JSON: ${parsed.error}`, name);
    continue;
  }
  data[key] = parsed.value;
}

const moduleIds = new Set();
let modulesTotal = 0;
let modulesWithTerminal = 0;

/* --- curriculum --- */
const curriculum = data.curriculum;
if (isObj(curriculum)) {
  if (!isObj(curriculum.meta) || !curriculum.meta.topic) {
    add("major", "content", "data/missing-meta", "curriculum.json meta.topic is missing.", "curriculum.json");
  }
  const tiers = asArray(curriculum.tiers);
  if (tiers.length !== 3) {
    add("blocker", "structure", "tier/count", `Expected exactly 3 tiers (Basic, Advanced, Deep), found ${tiers.length}.`, "curriculum.json");
  }

  const tierLabels = tiers.map((t) => `${t?.id ?? ""} ${t?.title ?? ""}`.toLowerCase());
  for (const required of ["basic", "advanced", "deep"]) {
    if (!tierLabels.some((label) => label.includes(required))) {
      add("major", "structure", "tier/label", `No tier identifiable as "${required}".`, "curriculum.json");
    }
  }

  // Optional specialisation tracks share the module schema but are not tiers,
  // so they are validated without affecting the three-tier requirement.
  const tracks = asArray(curriculum.tracks);

  for (const tier of [...tiers, ...tracks]) {
    const modules = asArray(tier?.modules);
    const tierName = tier?.id ?? tier?.title ?? "unknown-tier";
    const kind = tier?.isTrack ? "Track" : "Tier";

    if (modules.length < 4) {
      add("major", "structure", "tier/thin", `${kind} "${tierName}" has ${modules.length} modules; 4–6 expected.`, "curriculum.json");
    } else if (modules.length > 6) {
      add("minor", "structure", "tier/bloated", `${kind} "${tierName}" has ${modules.length} modules; 4–6 expected.`, "curriculum.json");
    }

    for (const mod of modules) {
      const id = mod?.id;
      const label = id ?? mod?.title ?? "(untitled module)";
      modulesTotal += 1;

      if (!id || typeof id !== "string") {
        add("major", "data", "module/bad-id", `Module "${label}" has no string id.`, "curriculum.json");
      } else if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) {
        add("minor", "data", "module/bad-id", `Module id "${id}" is not slug-form (a-z, 0-9, hyphens).`, "curriculum.json");
      } else if (moduleIds.has(id)) {
        add("blocker", "data", "module/duplicate-id", `Duplicate module id "${id}" — progress storage would collide.`, "curriculum.json");
      } else {
        moduleIds.add(id);
      }

      const blocks = asArray(mod?.explanation);
      if (blocks.length < 3) {
        add("major", "content", "module/missing-section", `Module "${label}": explanation has ${blocks.length} blocks (>=3 expected).`, "curriculum.json");
      }

      if (!mod?.plainSummary || String(mod.plainSummary).trim().length < 20) {
        add("minor", "clarity", "content/missing-plain-summary", `Module "${label}": no jargon-free plainSummary — a new learner has nothing to anchor on.`, "curriculum.json");
      }
      if (!mod?.analogy || String(mod.analogy).trim().length < 20) {
        add("minor", "clarity", "content/missing-analogy", `Module "${label}": no analogy before the mechanism.`, "curriculum.json");
      }

      const prose = proseTexts(blocks).join(" ");
      const stats = sentenceStats(prose);
      if (stats.long >= 2 || stats.average > 26) {
        add("minor", "clarity", "content/dense-prose", `Module "${label}": sentences average ${stats.average.toFixed(0)} words with ${stats.long} over 35 — split them.`, "curriculum.json");
      }
      if (/\b(simply|obviously|needless to say)\b/i.test(prose)) {
        add("minor", "clarity", "content/condescending-prose", `Module "${label}": uses "simply/obviously" — remove the assumed-obvious framing.`, "curriculum.json");
      }

      for (const block of blocks) {
        if (block?.type !== "code") continue;
        const lang = String(block.lang ?? "").toLowerCase();
        if (!SHELL_LANGS.has(lang)) continue;
        if (typeof block.linux === "string" || typeof block.windows === "string") {
          if (!block.linux || !block.windows) {
            add("major", "content", "content/commands-not-dual-os", `Module "${label}": shell code block is missing its ${block.linux ? "Windows" : "Linux"} form.`, "curriculum.json");
          }
        } else if (typeof block.code === "string" && POSIX_ONLY.test(block.code)) {
          add("major", "content", "content/commands-not-dual-os", `Module "${label}": shell block "${truncate(block.caption ?? block.code)}" is POSIX-only and not split by OS.`, "curriculum.json");
        }
      }

      for (const example of asArray(mod?.examples)) {
        const lang = String(example?.lang ?? "").toLowerCase();
        if (!SHELL_LANGS.has(lang)) continue;
        if (typeof example.linux === "string" || typeof example.windows === "string") {
          if (!example.linux || !example.windows) {
            add("major", "content", "content/commands-not-dual-os", `Module "${label}": example "${truncate(example.title ?? "")}" is missing its ${example.linux ? "Windows" : "Linux"} form.`, "curriculum.json");
          }
        } else if (typeof example.code === "string" && POSIX_ONLY.test(example.code)) {
          add("major", "content", "content/commands-not-dual-os", `Module "${label}": example "${truncate(example.title ?? "")}" is POSIX-only and not split by OS.`, "curriculum.json");
        }
      }

      if (isObj(mod?.terminal)) {
        modulesWithTerminal += 1;
        const shellCommands = asArray(mod.terminal.commands);
        if (shellCommands.length < 3) {
          add("minor", "interaction", "terminal/thin", `Module "${label}": terminal has ${shellCommands.length} commands (3+ expected).`, "curriculum.json");
        }
        for (const cmd of shellCommands) {
          if (typeof cmd?.linux !== "string" || !cmd.linux.trim() || typeof cmd?.windows !== "string" || !cmd.windows.trim()) {
            add("major", "content", "content/commands-not-dual-os", `Module "${label}": terminal command "${truncate(cmd?.name ?? "(unnamed)")}" needs both linux and windows text.`, "curriculum.json");
          }
          if (!cmd?.output) {
            add("minor", "interaction", "terminal/no-output", `Module "${label}": terminal command "${truncate(cmd?.name ?? "(unnamed)")}" has no authored output.`, "curriculum.json");
          }
        }
      }

      const steps = asArray(mod?.diagram?.steps);
      if (steps.length < 3) {
        add("major", "content", "module/missing-section", `Module "${label}": diagram has ${steps.length} steps (3–6 expected) — no state transition to animate.`, "curriculum.json");
      } else if (steps.length > 6) {
        add("minor", "content", "module/diagram-long", `Module "${label}": diagram has ${steps.length} steps; trim to 6.`, "curriculum.json");
      }

      if (asArray(mod?.examples).length < 1) {
        add("major", "content", "module/missing-section", `Module "${label}": no real-time examples.`, "curriculum.json");
      }

      if (asArray(mod?.useCases?.avoid).length < 1) {
        add("major", "content", "module/missing-section", `Module "${label}": no anti-use-cases ("when not to use it").`, "curriculum.json");
      }

      const rows = asArray(mod?.alternatives?.rows);
      if (rows.length < 2) {
        add("minor", "content", "module/thin-alternatives", `Module "${label}": trade-off table has ${rows.length} rows (2–3 expected).`, "curriculum.json");
      }

      const refs = asArray(mod?.references);
      if (refs.length < 3) {
        add("minor", "content", "module/thin-references", `Module "${label}": ${refs.length} references (3–6 expected).`, "curriculum.json");
      }
      for (const ref of refs) {
        const problem = badUrl(ref?.url);
        if (problem) {
          add("major", "content", "ref/url", `Module "${label}": reference "${ref?.title ?? "(untitled)"}" — ${problem}.`, "curriculum.json");
        }
      }
    }
  }
}

/* --- quizzes --- */
if (isObj(data.quizzes)) {
  const quizzes = asArray(data.quizzes.quizzes);
  if (quizzes.length === 0) {
    add("major", "content", "quiz/none", "quizzes.json has no quizzes.", "quizzes.json");
  }
  for (const quiz of quizzes) {
    const qid = quiz?.id ?? "(untitled quiz)";
    for (const ref of asArray(quiz?.moduleIds)) {
      if (moduleIds.size && !moduleIds.has(ref)) {
        add("major", "data", "quiz/orphan-module", `Quiz "${qid}" references unknown module id "${ref}".`, "quizzes.json");
      }
    }
    const questions = asArray(quiz?.questions);
    if (questions.length < 6) {
      add("minor", "content", "quiz/thin", `Quiz "${qid}" has ${questions.length} questions (6–12 expected).`, "quizzes.json");
    }
    for (const q of questions) {
      if (!q?.explanation || String(q.explanation).trim().length < 20) {
        add("minor", "content", "quiz/no-explanation", `Question "${q?.id ?? "(untitled)"}" lacks a teaching explanation.`, "quizzes.json");
      }
      if (q?.type === "multi" ? !asArray(q?.answerIndices).length : typeof q?.answerIndex !== "number") {
        add("major", "data", "quiz/bad-answer", `Question "${q?.id ?? "(untitled)"}" has no valid answer key for type "${q?.type}".`, "quizzes.json");
      }
    }
  }
}

/* --- interview prep --- */
if (isObj(data.interview)) {
  const levels = asArray(data.interview.levels);
  if (levels.length !== 3) {
    add("major", "content", "interview/levels", `Expected 3 interview levels, found ${levels.length}.`, "interviewPrep.json");
  }
  for (const level of levels) {
    const lid = level?.id ?? "(untitled level)";
    if (asArray(level?.qa).length < 8) {
      add("minor", "content", "interview/thin-bank", `Level "${lid}" has ${asArray(level?.qa).length} Q&A (8–15 expected).`, "interviewPrep.json");
    }
    const challenges = asArray(level?.challenges);
    if (challenges.length < 2) {
      add("minor", "content", "interview/thin-bank", `Level "${lid}" has ${challenges.length} coding challenges (2–4 expected).`, "interviewPrep.json");
    }
    for (const ch of challenges) {
      if (!ch?.complexity) {
        add("minor", "content", "interview/missing-complexity", `Challenge "${ch?.title ?? "(untitled)"}" has no complexity analysis.`, "interviewPrep.json");
      }
    }
    if (!asArray(level?.redFlags).length) {
      add("minor", "content", "interview/thin-bank", `Level "${lid}" has no red flags section.`, "interviewPrep.json");
    }
  }
}

/* --- capstone --- */
if (isObj(data.e2e)) {
  const steps = asArray(data.e2e.steps);
  if (steps.length === 0) {
    add("major", "content", "e2e/no-steps", "e2eProject.json has no build steps.", "e2eProject.json");
  }
  for (const s of steps) {
    const stepLabel = s?.title ?? s?.n ?? "(untitled)";
    if (!asArray(s?.files).length && !asArray(s?.commands).length) {
      add("major", "content", "e2e/empty-step", `Capstone step "${stepLabel}" has neither commands nor files.`, "e2eProject.json");
    }
    for (const command of asArray(s?.commands)) {
      checkCommandShape(command, `Capstone step "${stepLabel}"`, "e2eProject.json", command?.label);
    }
    if (asArray(s?.commands).length && !isObj(s?.terminal)) {
      add("minor", "interaction", "terminal/no-capstone-console", `Capstone step "${stepLabel}" has commands but no terminal spec — they cannot be tried in the browser.`, "e2eProject.json");
    }
    for (const cmd of asArray(s?.terminal?.commands)) {
      if (typeof cmd?.linux !== "string" || !cmd.linux.trim() || typeof cmd?.windows !== "string" || !cmd.windows.trim()) {
        add("major", "content", "content/commands-not-dual-os", `Capstone step "${stepLabel}": terminal command "${truncate(cmd?.name ?? "(unnamed)")}" needs both linux and windows text.`, "e2eProject.json");
      }
    }
  }
  if (!asArray(data.e2e.failures).length) {
    add("minor", "content", "e2e/no-failures", "Capstone has no failure-diagnosis section.", "e2eProject.json");
  }
  if (!asArray(data.e2e.deploymentChecklist).length) {
    add("minor", "content", "e2e/no-checklist", "Capstone has no deployment checklist.", "e2eProject.json");
  }
}

/* --- placeholders across all data files --- */
const PLACEHOLDER = /\b(lorem ipsum|todo\b|tbd\b|placeholder|coming soon|fixme|xxx\b)/i;
for (const [key, name] of Object.entries(DATA_FILES)) {
  if (!data[key]) continue;
  for (const str of collectStrings(data[key])) {
    if (PLACEHOLDER.test(str)) {
      const snippet = str.slice(0, 60).replace(/\s+/g, " ");
      add("blocker", "content", "placeholder/content", `Placeholder text in ${name}: "${snippet}…"`, name);
    }
  }
}

/* ------------------------------------------------------------------ */
/* App checks                                                          */
/* ------------------------------------------------------------------ */

if (pkg) {
  const scripts = pkg.scripts ?? {};
  if (!scripts.build) {
    add("blocker", "delivery", "app/no-build-script", "package.json has no build script; deploy and verification cannot run.", "package.json");
  }
} else if (existsSync(join(ROOT, "index.html"))) {
  // zero-build variant: acceptable, note it.
} else {
  add("major", "delivery", "app/no-entry", "No package.json and no index.html at project root — nothing to serve.", null);
}

if (isVite) {
  const viteCfg = sourceFiles.find((p) => basename(p).startsWith("vite.config"));
  if (!viteCfg) {
    add("major", "delivery", "app/vite-base", "Vite project has no vite.config — relative base cannot be set.", null);
  } else {
    const text = readText(viteCfg);
    if (!/base\s*:\s*['"]\.\/['"]/.test(text)) {
      add("major", "delivery", "app/vite-base", "vite.config does not set base: './' — assets break under a sub-path host.", rel(viteCfg));
    }
  }
}

const usesBrowserRouter = /\bBrowserRouter\b/.test(sourceText);
const usesHashRouter = /\bHashRouter\b/.test(sourceText) || /#\//.test(sourceText);
if (usesBrowserRouter && !usesHashRouter) {
  add("blocker", "interaction", "app/browser-router", "BrowserRouter without HashRouter — deep links 404 on static hosts after refresh.", null);
}

const diagramFile = sourceFiles.find((p) => /animated?diagram/i.test(basename(p)));
if (diagramFile) {
  const text = readText(diagramFile);
  const controls = ["Pause", "Reset", "Step"].filter((c) => new RegExp(`>\\s*${c}|"${c}"|'${c}'`).test(text));
  if (controls.length < 3) {
    add("major", "a11y", "a11y/diagram-controls", `Diagram component missing controls: ${["Pause", "Reset", "Step"].filter((c) => !controls.includes(c)).join(", ")}.`, rel(diagramFile));
  }
  if (!/prefers-reduced-motion|usePrefersReducedMotion/.test(text)) {
    add("major", "a11y", "a11y/reduced-motion", "Diagram component ignores prefers-reduced-motion.", rel(diagramFile));
  }
} else if (isObj(curriculum)) {
  add("major", "a11y", "a11y/diagram-controls", "No animated diagram component found, but curriculum declares diagrams.", null);
}

const terminalFile = sourceFiles.find((p) => /browserterminal|terminal/i.test(basename(p)));
if (modulesTotal > 0 && modulesWithTerminal === 0) {
  add("minor", "interaction", "terminal/no-specs", "No module has a terminal spec — lesson commands are copy-paste only, not tryable in the page.", "curriculum.json");
}
if (modulesWithTerminal > 0 && !terminalFile) {
  add("major", "interaction", "terminal/no-component", `Curriculum defines ${modulesWithTerminal} terminal panel(s) but no terminal component exists.`, null);
}
if (terminalFile) {
  const text = readText(terminalFile);
  if (/\beval\s*\(|new\s+Function\s*\(/.test(text)) {
    add("blocker", "interaction", "terminal/unsafe-exec", `Terminal component uses eval/Function — learner input must be matched, never executed (${rel(terminalFile)}).`, rel(terminalFile));
  }
  if (!/aria-live|role=["']log["']/.test(text)) {
    add("minor", "a11y", "terminal/no-live-region", "Terminal output is not announced to screen readers (missing aria-live / role=log).", rel(terminalFile));
  }
}

const cssText = sourceFiles.filter((p) => [".css", ".scss"].includes(extname(p))).map(readText).join("\n");
if (!/prefers-reduced-motion/.test(cssText) && !/prefers-reduced-motion/.test(sourceText)) {
  add("major", "a11y", "a11y/reduced-motion", "No prefers-reduced-motion handling anywhere in CSS or JS.", null);
}

const storageFiles = sourceFiles.filter((p) => /localStorage/.test(readText(p)));
if (storageFiles.length === 0) {
  add("blocker", "interaction", "store/no-storage", "No localStorage usage found — progress tracking is missing.", null);
} else {
  const unguarded = storageFiles.filter((p) => !/\btry\b/.test(readText(p)));
  if (unguarded.length) {
    add("major", "interaction", "store/unguarded-localstorage", `localStorage used without try/catch in: ${unguarded.map(rel).join(", ")} — crashes when storage is blocked.`, rel(unguarded[0]));
  }
  if (!/importState|exportState|exportedAt|application\/json/.test(sourceText)) {
    add("minor", "interaction", "store/no-export-import", "No progress export/import found.", null);
  }
}

const workflows = allFiles.filter((p) => /[\\/]\.github[\\/]workflows[\\/].*\.ya?ml$/.test(p));
if (workflows.length === 0) {
  add("major", "delivery", "deploy/missing-workflow", "No .github/workflows deploy file.", null);
}

const readme = allFiles.find((p) => /readme\.md$/i.test(p));
if (!readme) {
  add("minor", "delivery", "docs/readme", "No README.", null);
} else if (!/npm run build|build\b/i.test(readText(readme))) {
  add("minor", "delivery", "docs/readme", "README does not document the build step.", rel(readme));
}

/* ------------------------------------------------------------------ */
/* Report                                                              */
/* ------------------------------------------------------------------ */

const WEIGHT = { blocker: 15, major: 7, minor: 2 };
const score = Math.max(0, 100 - findings.reduce((sum, f) => sum + WEIGHT[f.severity], 0));
const grade = score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : score >= 60 ? "D" : "F";
const counts = {
  blocker: findings.filter((f) => f.severity === "blocker").length,
  major: findings.filter((f) => f.severity === "major").length,
  minor: findings.filter((f) => f.severity === "minor").length,
};
const topic = curriculum?.meta?.topic ?? basename(ROOT);

if (JSON_OUT) {
  process.stdout.write(
    JSON.stringify(
      { root: ROOT, topic, score, grade, counts, filesScanned: allFiles.length, findings },
      null,
      2
    ) + "\n"
  );
} else {
  const order = { blocker: 0, major: 1, minor: 2 };
  const sorted = [...findings].sort((a, b) => order[a.severity] - order[b.severity]);
  const lines = [];
  lines.push(`# Audit report — ${topic}`);
  lines.push("");
  lines.push(`Score: **${score} / 100**  Grade: **${grade}**`);
  lines.push(`Files scanned: ${allFiles.length} · Blockers: ${counts.blocker} · Majors: ${counts.major} · Minors: ${counts.minor}`);
  lines.push("");
  for (const severity of ["blocker", "major", "minor"]) {
    const group = sorted.filter((f) => f.severity === severity);
    lines.push(`## ${severity[0].toUpperCase()}${severity.slice(1)}s (${group.length})`);
    lines.push("");
    if (!group.length) {
      lines.push("_None._");
    } else {
      for (const f of group) {
        lines.push(`- \`${f.code}\` — ${f.message}${f.file ? ` _(${f.file})_` : ""}`);
      }
    }
    lines.push("");
  }
  lines.push("> Static findings only. Technical accuracy, diagram value, and runtime behavior still require manual review.");
  process.stdout.write(lines.join("\n") + "\n");
}

process.exit(counts.blocker > 0 ? 1 : 0);
