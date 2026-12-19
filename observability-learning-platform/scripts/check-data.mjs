// Zero-dependency data check. Usage: node scripts/check-data.mjs
import { readFileSync, existsSync } from "node:fs";

const root = new URL("../src/data/", import.meta.url);
const read = (name) => JSON.parse(readFileSync(new URL(name, root), "utf8").replace(/^\uFEFF/, ""));

const problems = [];
const fail = (m) => problems.push(m);
const curriculum = read("curriculum.json");
const quizzes = read("quizzes.json");
const interviews = read("interviewPrep.json");
const capstone = read("e2eProject.json");

const modules = curriculum.tiers.flatMap((t) => t.modules);
const ids = new Set();
const categories = new Set(["foundations", "signals", "logging", "metrics", "tracing", "tools", "choosing", "operations"]);

for (const tier of curriculum.tiers) {
  if (tier.modules.length !== 5) fail(`${tier.id}: expected 5 modules, found ${tier.modules.length}`);
  for (const mod of tier.modules) {
    if (ids.has(mod.id)) fail(`duplicate module id ${mod.id}`);
    ids.add(mod.id);
    if (!categories.has(mod.category)) fail(`${mod.id}: unknown category ${mod.category}`);
    if (!mod.plainSummary || !mod.analogy) fail(`${mod.id}: missing plainSummary or analogy`);
    if (!Array.isArray(mod.explanation) || mod.explanation.length < 4) fail(`${mod.id}: thin explanation`);
    if (!mod.diagram?.steps?.length || mod.diagram.steps.some((s) => !s.label || !s.detail)) fail(`${mod.id}: diagram steps incomplete`);
    if (!mod.diagram?.staticFrame) fail(`${mod.id}: missing staticFrame`);
    if (!mod.examples?.length || mod.examples.some((e) => !e.code || !e.explain)) fail(`${mod.id}: examples incomplete`);
    if (!mod.useCases?.good?.length || !mod.useCases?.avoid?.length) fail(`${mod.id}: useCases incomplete`);
    if (!mod.alternatives?.rows?.length) fail(`${mod.id}: alternatives incomplete`);
    for (const row of mod.alternatives?.rows ?? []) {
      if (!Array.isArray(row.pros)) fail(`${mod.id}: row ${row.approach} pros must be a list`);
      if (!Array.isArray(row.cons)) fail(`${mod.id}: row ${row.approach} cons must be a list`);
    }
    if (!mod.references?.length) fail(`${mod.id}: no references`);
    for (const ref of mod.references ?? []) if (!/^https:\/\//.test(ref.url ?? "")) fail(`${mod.id}: bad reference url ${ref.url}`);
    const commands = mod.terminal?.commands ?? [];
    if (commands.length < 3) fail(`${mod.id}: fewer than 3 terminal commands`);
    for (const cmd of commands) if (!cmd.linux || !cmd.windows || !cmd.output) fail(`${mod.id}: command ${cmd.name} lacks linux/windows/output`);
  }
}

for (const quiz of quizzes.quizzes) {
  for (const id of quiz.moduleIds) if (!ids.has(id)) fail(`${quiz.id}: unknown module ${id}`);
  for (const q of quiz.questions) {
    if (!q.options?.length) fail(`${q.id}: no options`);
    if (!Number.isInteger(q.answerIndex) || q.answerIndex < 0 || q.answerIndex >= q.options.length) fail(`${q.id}: answerIndex out of range`);
    if (!q.explanation) fail(`${q.id}: no explanation`);
  }
}

for (const levelId of ["junior", "mid", "senior"]) {
  const level = interviews.levels.find((e) => e.id === levelId);
  if (!level) { fail(`interview level ${levelId} missing`); continue; }
  if (level.qa.length !== 10) fail(`${levelId}: expected 10 questions`);
  if (level.challenges.length !== 2) fail(`${levelId}: expected 2 challenges`);
  if (!level.systemDesign?.length) fail(`${levelId}: no design prompts`);
  for (const ch of level.challenges) if (!ch.complexity) fail(`${levelId}/${ch.title}: no complexity`);
}

if (capstone.steps.length !== 8) fail(`capstone: expected 8 steps, found ${capstone.steps.length}`);
for (const step of capstone.steps) {
  for (const f of step.files ?? []) if (!f.code || !f.path) fail(`capstone step ${step.n}: bad file`);
  for (const cmd of step.terminal?.commands ?? []) if (!cmd.linux || !cmd.windows || !cmd.output) fail(`capstone step ${step.n}: command ${cmd.name} incomplete`);
}

if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log(`ok: ${modules.length} modules, ${quizzes.quizzes.length} quizzes, ${interviews.levels.length} interview levels, ${capstone.steps.length} capstone steps`);
