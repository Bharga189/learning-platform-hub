// Zero-dependency data check for the curriculum, quizzes, interview bank, and capstone.
// Usage: node scripts/check-data.mjs
import { readFileSync } from "node:fs";

const root = new URL("../src/data/", import.meta.url);
const read = (name) => JSON.parse(readFileSync(new URL(name, root), "utf8"));

const problems = [];
const fail = (message) => problems.push(message);
const curriculum = read("curriculum.json");
const quizzes = read("quizzes.json");
const interviews = read("interviewPrep.json");
const capstone = read("e2eProject.json");

const modules = curriculum.tiers.flatMap((tier) => tier.modules);
const ids = new Set();
const banned = /\b(TBD|TODO|lorem ipsum|foo|bar|baz)\b/i;
const expectedModules = { basic: 4, advanced: 4, deep: 7 };
const categories = new Set([
  "principles",
  "creational",
  "behavioral",
  "structural",
  "architectural",
  "functional",
  "cross-cutting",
]);

for (const tier of curriculum.tiers) {
  const expected = expectedModules[tier.id];
  if (expected && tier.modules.length !== expected) {
    fail(`${tier.id}: expected ${expected} modules, found ${tier.modules.length}`);
  }
  for (const mod of tier.modules) {
    if (ids.has(mod.id)) fail(`duplicate module id ${mod.id}`);
    ids.add(mod.id);
    if (!categories.has(mod.category)) fail(`${mod.id}: unknown category ${mod.category}`);
    if (!mod.plainSummary || !mod.analogy) fail(`${mod.id}: missing plainSummary or analogy`);
    if (!Array.isArray(mod.explanation) || mod.explanation.length < 4) fail(`${mod.id}: thin explanation`);
    if (!mod.diagram?.steps?.length || mod.diagram.steps.some((s) => !s.label || !s.detail)) {
      fail(`${mod.id}: diagram steps incomplete`);
    }
    if (!mod.diagram?.staticFrame) fail(`${mod.id}: missing staticFrame`);
    if (!mod.examples?.length || mod.examples.some((e) => !e.code || !e.explain)) {
      fail(`${mod.id}: examples incomplete`);
    }
    if (!mod.useCases?.good?.length || !mod.useCases?.avoid?.length) fail(`${mod.id}: useCases incomplete`);
    if (!mod.alternatives?.rows?.length) fail(`${mod.id}: alternatives incomplete`);
    if (!mod.references?.length) fail(`${mod.id}: no references`);
    for (const ref of mod.references ?? []) {
      if (!/^https:\/\//.test(ref.url ?? "")) fail(`${mod.id}: bad reference url ${ref.url}`);
    }
    const commands = mod.terminal?.commands ?? [];
    if (!commands.length) fail(`${mod.id}: no terminal commands`);
    for (const command of commands) {
      if (!command.linux || !command.windows || !command.output) fail(`${mod.id}: command ${command.name} lacks linux/windows/output`);
    }
    const text = JSON.stringify(mod);
    if (banned.test(text)) fail(`${mod.id}: placeholder word found`);
  }
}

for (const quiz of quizzes.quizzes) {
  if (quiz.questions.length !== 8) fail(`${quiz.id}: expected 8 questions`);
  for (const id of quiz.moduleIds) if (!ids.has(id)) fail(`${quiz.id}: unknown module ${id}`);
  for (const question of quiz.questions) {
    if (!question.options?.length) fail(`${question.id}: no options`);
    if (!Number.isInteger(question.answerIndex) || question.answerIndex < 0 || question.answerIndex >= question.options.length) {
      fail(`${question.id}: answerIndex out of range`);
    }
    if (!question.explanation) fail(`${question.id}: no explanation`);
  }
}

for (const levelId of ["junior", "mid", "senior"]) {
  const level = interviews.levels.find((entry) => entry.id === levelId);
  if (!level) {
    fail(`interview level ${levelId} missing`);
    continue;
  }
  if (level.qa.length !== 12) fail(`${levelId}: expected 12 questions`);
  if (level.challenges.length !== 3) fail(`${levelId}: expected 3 challenges`);
  if (!level.systemDesign?.length) fail(`${levelId}: no design prompts`);
}

if (capstone.steps.length !== 9) fail(`capstone: expected 9 steps, found ${capstone.steps.length}`);
for (const step of capstone.steps) {
  if (!step.files?.length && !step.commands?.length) fail(`capstone step ${step.n}: empty`);
  for (const file of step.files ?? []) if (!file.code || !file.path) fail(`capstone step ${step.n}: bad file`);
  for (const command of step.terminal?.commands ?? []) {
    if (!command.linux || !command.windows || !command.output) fail(`capstone step ${step.n}: command ${command.name} incomplete`);
  }
}

const text = JSON.stringify({ curriculum, quizzes, interviews, capstone });
if (/\bRust\b|\bAngular\b|\bcargo\b|\bnotesd\b/.test(text)) fail("leftover wording from another topic found");

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`ok: ${modules.length} modules, ${quizzes.quizzes.length} quizzes, ${interviews.levels.length} interview levels, ${capstone.steps.length} capstone steps`);
