// Module categories used to label modules. The ids live in the module data.
export const CATEGORY_LABELS = {
  foundations: "Foundations",
  communication: "Communication",
  data: "Data",
  runtime: "Runtime",
  patterns: "Patterns",
  resilience: "Resilience",
  platform: "Platform",
  operations: "Operations",
};

export const categoryLabel = (id) => CATEGORY_LABELS[id] ?? "General";
