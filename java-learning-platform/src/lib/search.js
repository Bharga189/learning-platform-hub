export function blockText(blocks) {
  if (!Array.isArray(blocks)) return "";
  return blocks
    .map((block) => {
      if (!block) return "";
      switch (block.type) {
        case "code":
          return `${block.caption ?? ""} ${block.code ?? block.linux ?? ""} ${block.windows ?? ""}`;
        case "list":
          return (block.items ?? []).join(" ");
        case "table":
          return (block.rows ?? []).flat().join(" ");
        default:
          return block.text ?? "";
      }
    })
    .join(" ");
}

import { groupsOf } from "./groups.js";

export function buildSearchIndex({ curriculum, quizzes, interviewPrep }) {
  const items = [];

  for (const tier of groupsOf(curriculum)) {
    for (const mod of tier.modules) {
      items.push({
        type: "module",
        label: tier.title,
        title: mod.title,
        href: `#/tier/${tier.id}/${mod.id}`,
        text: [
          mod.title,
          mod.plainSummary ?? "",
          mod.analogy ?? "",
          blockText(mod.explanation),
          (mod.tags ?? []).join(" "),
        ].join(" "),
      });
    }
  }

  for (const quiz of quizzes.quizzes) {
    items.push({
      type: "quiz",
      label: "Quiz",
      title: quiz.title,
      href: `#/quiz/${quiz.id}`,
      text: [quiz.title, ...(quiz.questions ?? []).map((q) => `${q.prompt} ${q.explanation}`)].join(" "),
    });
  }

  for (const level of interviewPrep.levels) {
    for (const entry of level.qa ?? []) {
      items.push({
        type: "interview",
        label: `${level.title} interview`,
        title: entry.q,
        href: `#/interview/${level.id}`,
        text: `${entry.q} ${entry.a}`,
      });
    }
    for (const challenge of level.challenges ?? []) {
      items.push({
        type: "challenge",
        label: `${level.title} challenge`,
        title: challenge.title,
        href: `#/interview/${level.id}`,
        text: `${challenge.title} ${challenge.statement}`,
      });
    }
  }

  return items;
}

export function search(index, query) {
  const q = String(query ?? "").trim().toLowerCase();
  if (q.length < 2) return [];
  const terms = q.split(/\s+/).filter(Boolean);

  return index
    .map((item) => {
      const haystack = item.text.toLowerCase();
      const title = item.title.toLowerCase();
      let score = 0;
      for (const term of terms) {
        if (title.includes(term)) score += 6;
        if (haystack.includes(term)) score += 2;
      }
      return { item, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 30)
    .map((entry) => entry.item);
}
