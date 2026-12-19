// Pattern categories used to label modules. The ids live in the module data.
export const CATEGORY_LABELS = {
  principles: "Principles",
  creational: "Creational",
  behavioral: "Behavioral",
  structural: "Structural",
  architectural: "Architecture",
  functional: "Functional",
  "cross-cutting": "Cross-cutting",
};

export const categoryLabel = (id) => CATEGORY_LABELS[id] ?? "General";
