// Rebuild src/data/curriculum.json from the three tier files.
// Usage: node scripts/merge-curriculum.mjs
import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("../src/data/", import.meta.url);
const read = (name) => JSON.parse(readFileSync(new URL(name, root), "utf8"));

const tiers = ["tier-basic.json", "tier-advanced.json", "tier-deep.json"].map(read);

const meta = {
  topic: "Design Patterns",
  slug: "design-patterns",
  documentedVersion: "Java 25 (patterns and principles)",
  generatedAt: "2026-12-12",
  authorNote:
    "Covers SOLID principles, the classic creational, structural, and behavioral patterns in modern Java, and the judgment needed to remove a pattern that no longer pays. Frameworks appear as sources to read, not as the subject.",
};

const curriculum = { meta, tiers, tracks: [] };
writeFileSync(new URL("curriculum.json", root), JSON.stringify(curriculum, null, 2) + "\n");
console.log(`wrote curriculum.json: ${tiers.length} tiers, ${tiers.reduce((n, t) => n + t.modules.length, 0)} modules`);
