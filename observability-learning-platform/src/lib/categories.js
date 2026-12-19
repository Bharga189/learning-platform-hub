// Module categories used to label modules. The ids live in the module data.
export const CATEGORY_LABELS = {
  foundations: "Foundations",
  signals: "Signals",
  logging: "Logging",
  metrics: "Metrics",
  tracing: "Tracing",
  tools: "Tools",
  choosing: "Choosing",
  operations: "Operations",
};

export const categoryLabel = (id) => CATEGORY_LABELS[id] ?? "General";
