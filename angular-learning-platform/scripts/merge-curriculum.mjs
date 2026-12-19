// Rebuild src/data/curriculum.json from the three tier files.
// Usage: node scripts/merge-curriculum.mjs
import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("../src/data/", import.meta.url);
const read = (name) => JSON.parse(readFileSync(new URL(name, root), "utf8"));

const tiers = ["tier-basic.json", "tier-advanced.json", "tier-deep.json"].map(read);

const meta = {
  topic: "Angular",
  slug: "angular",
  documentedVersion: "Angular 22 (June 2026)",
  generatedAt: "2026-12-12",
  authorNote:
    "Covers the modern stack: standalone components, signals, resources, Signal Forms, zoneless change detection with OnPush defaults, Vitest, and the Ivy renderer. RxJS appears where streams are the right tool; NgModules appear only as legacy context.",
};

const curriculum = { meta, tiers, tracks: [] };
writeFileSync(new URL("curriculum.json", root), JSON.stringify(curriculum, null, 2) + "\n");
console.log(`wrote curriculum.json: ${tiers.length} tiers, ${tiers.reduce((n, t) => n + t.modules.length, 0)} modules`);
