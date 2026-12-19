# Content Schemas — the four data files

All content lives in `src/data/*.json`. The UI renders whatever the schema allows, so the schema is the contract: keep the shapes exactly, and the components stay simple.

Every file has a top-level `meta` block with `topic`, `version` (of the topic documented), `generatedAt` (ISO date), and `tiers`/`levels` as applicable. The app reads `meta.topic` for the header and page title.

---

## `curriculum.json`

```json
{
  "meta": {
    "topic": "Rust",
    "slug": "rust",
    "documentedVersion": "1.83",
    "generatedAt": "2026-01-15",
    "authorNote": "One sentence on scope and what was intentionally left out."
  },
  "tiers": [
    {
      "id": "basic",
      "title": "Basic — Foundations",
      "level": 1,
      "summary": "After this tier you can install, build, and read ordinary Rust.",
      "assumes": "Programming experience in any language.",
      "modules": [
        {
          "id": "b1-ownership-mental-model",
          "title": "The Ownership Mental Model",
          "plainSummary": "Every value has exactly one owner, and when the owner goes away the value is cleaned up.",
          "analogy": "Think of a library book: one person holds it at a time, and returning it frees it for the next reader. The analogy stops at copying — Rust does not let two owners share the same book.",
          "estimatedMinutes": 15,
          "tags": ["memory", "core"],
          "explanation": [
            { "type": "p", "text": "Plain paragraph. Inline code uses `backticks`." },
            { "type": "analogy", "text": "A short everyday comparison, followed by where it breaks." },
            { "type": "h", "text": "Subheading text" },
            { "type": "code", "lang": "rust", "caption": "What this demonstrates", "code": "fn main() {\n    let s = String::from(\"hi\");\n    takes(s); // s moved\n}\n\nfn takes(v: String) { drop(v); }" },
            { "type": "code", "lang": "bash", "caption": "Install and check the toolchain", "linux": "curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh", "windows": "winget install Rustlang.Rustup" },
            { "type": "callout", "variant": "warning", "text": "The pitfall, stated plainly." },
            { "type": "list", "ordered": false, "items": ["Point one", "Point two"] }
          ],
          "diagram": {
            "engine": "animated-svg",
            "title": "Value moved into a function and dropped",
            "caption": "Ownership travels with the value; the caller's binding becomes invalid.",
            "steps": [
              { "label": "Allocate", "detail": "String::from allocates heap buffer, stores pointer/len/cap on stack." },
              { "label": "Move", "detail": "Calling takes(s) copies the triple and invalidates the original binding." },
              { "label": "Drop", "detail": "takes returns, drop frees the heap buffer exactly once." }
            ],
            "staticFrame": "Same three states as a static SVG for reduced motion."
          },
          "examples": [
            { "title": "Zero-copy string splitting", "lang": "rust", "code": "let parts: Vec<&str> = line.split(',').collect();", "explain": "Why this compiles without allocation.", "output": "Optional: expected output or behavior" }
          ],
          "terminal": {
            "welcome": "Try the commands from this module. They run in a safe simulator, not on your machine.",
            "cwd": { "linux": "~/rust-lab", "windows": "C:\\Users\\learner\\rust-lab" },
            "commands": [
              {
                "name": "rustc --version",
                "description": "Print the installed compiler version.",
                "linux": "rustc --version",
                "windows": "rustc --version",
                "output": "rustc 1.83.0 (90b35a623 2024-11-26)"
              },
              {
                "name": "cargo new",
                "description": "Create a new binary project.",
                "linux": "cargo new hello && cd hello",
                "windows": "cargo new hello; cd hello",
                "output": "     Created binary (application) `hello` package",
                "note": "PowerShell uses ; instead of && to chain commands."
              }
            ]
          },
          "useCases": {
            "good": ["Systems code with tight memory budgets", "..."],
            "avoid": [
              { "when": "Throwaway scripts", "instead": "Python or a shell script", "why": "Compile-edit loop costs more than the runtime you save." }
            ]
          },
          "alternatives": {
            "baseline": "Rust ownership",
            "rows": [
              { "approach": "Manual malloc/free (C)", "pros": ["Maximal control"], "cons": ["Use-after-free"], "performance": "Fastest when correct", "ecosystem": "Vast, aging", "bestFor": "Tiny embedded targets" },
              { "approach": "Tracing GC (Go, Java)", "pros": ["Simpler logic"], "cons": ["Pause latency"], "performance": "Predictable throughput, not tail latency", "ecosystem": "Mature", "bestFor": "Services where p99 matters less than p50" }
            ]
          },
          "references": [
            { "title": "The Rust Programming Language, ch. 4", "url": "https://doc.rust-lang.org/book/ch04-00-understanding-ownership.html", "kind": "official" }
          ]
        }
      ]
    }
  ]
}
```

Field rules:
- `plainSummary` and `analogy` are required. `plainSummary` is one jargon-free sentence; `analogy` is 1–2 sentences and must end by naming where the comparison stops matching.
- `explanation` is a **block array**, never one giant HTML string. Block types: `p`, `h`, `code`, `callout` (`variant`: `info` | `warning` | `danger`), `list`, `table` (`head`, `rows`), `analogy`.
- A `code` block with `lang` of `bash`, `sh`, `shell`, `zsh`, `powershell`, `pwsh`, or `cmd` uses `linux` + `windows` instead of `code`. Both are required unless the command is byte-identical on both, in which case a single `code` string is fine. Add `macos` only when it differs from Linux.
- `terminal.commands` is 3–8 entries. Each needs `name`, `description`, `linux`, `windows`, real `output`, and optional `note`. The terminal matches typed input against the current OS variant; output is authored, not generated. Never put secrets, real tokens, or commands that would be destructive if copied.
- `diagram.steps` is the animation timeline — 3 to 6 steps, each a state transition, not a restatement of the previous step.
- `useCases.avoid` is required and needs at least one entry.
- `alternatives.rows` needs 2–3 rows.
- `references` needs 3–6 entries; `kind` is `official` | `spec` | `source` | `article`.
- `id` is `"<tierInitial><n>-<slug>"`, stable forever — progress is keyed on it.

---

## `e2eProject.json`

```json
{
  "meta": { "topic": "Rust", "slug": "rust", "title": "Capstone: log-processing CLI with a pluggable parser" },
  "overview": "One paragraph on what gets built and why it exercises all three tiers.",
  "architecture": {
    "engine": "animated-svg",
    "title": "Capstone architecture",
    "steps": [{ "label": "Ingest", "detail": "..." }]
  },
  "prerequisites": ["Rust 1.83 toolchain", "..."],
  "steps": [
    {
      "n": 1,
      "title": "Scaffold the workspace",
      "commands": [
        {
          "label": "Create the binary crate",
          "linux": "cargo new loglens --bin && cd loglens",
          "windows": "cargo new loglens --bin; cd loglens",
          "output": "     Created binary (application) `loglens` package"
        }
      ],
      "files": [{ "path": "Cargo.toml", "lang": "toml", "code": "..." }],
      "explain": "Why a workspace here rather than a single crate.",
      "terminal": {
        "welcome": "Run this step in the browser console.",
        "commands": [
          {
            "name": "cargo new loglens --bin",
            "description": "Create the project skeleton.",
            "linux": "cargo new loglens --bin && cd loglens",
            "windows": "cargo new loglens --bin; cd loglens",
            "output": "     Created binary (application) `loglens` package"
          }
        ]
      }
    }
  ],
  "tree": "loglens/\n├── Cargo.toml\n└── src/...",
  "config": [{ "path": ".env.example", "lang": "bash", "code": "LOGLENS_FORMAT=json" }],
  "deploymentChecklist": ["..."],
  "failures": [
    { "symptom": "Parser hangs on malformed line", "cause": "Loop reads to EOF without a bound", "fix": "..." }
  ],
  "extensions": ["..."]
}
```

`steps[].files` must contain complete file contents. A step that says "implement the handler" without the code is a stub.

`commands` accepts either a plain string (only when it is identical on every OS) or an object with `label`, `linux`, `windows`, optional `output` and `note`. Prefer objects: the UI renders OS tabs and the "Run in browser" button needs both forms. A step with `commands` and no `terminal` is a defect — the console cannot run what was never authored.

---

## `quizzes.json`

```json
{
  "meta": { "topic": "Rust", "slug": "rust" },
  "quizzes": [
    {
      "id": "q-basic",
      "tier": "basic",
      "title": "Basic Tier Check",
      "moduleIds": ["b1-ownership-mental-model"],
      "questions": [
        {
          "id": "q-basic-1",
          "type": "mcq",
          "prompt": "What happens to the original binding after a move?",
          "options": ["It is zeroed", "It becomes invalid and cannot be used", "It is cloned", "It is kept alive by a reference count"],
          "answerIndex": 1,
          "explanation": "The compiler treats the binding as uninitialized; using it is a compile error, not a runtime check.",
          "difficulty": "easy",
          "tags": ["ownership"]
        }
      ]
    }
  ]
}
```

Question types: `mcq` (exactly one `answerIndex`), `multi` (`answerIndices` array), `code-output` (`prompt` contains a code block; answer options are possible outputs), `scenario` (long prompt, options are courses of action).

Rules:
- Every question has a non-empty `explanation` that teaches the underlying rule — not "because B is correct".
- 6–12 questions per tier, at least one `code-output` and one `scenario` per tier.
- `moduleIds` must exist in `curriculum.json`; the quiz runner links back to them.
- Never randomize the stored order — shuffle at render time so `answerIndex` stays valid.

---

## `interviewPrep.json`

```json
{
  "meta": { "topic": "Rust", "slug": "rust" },
  "levels": [
    {
      "id": "junior",
      "title": "Junior",
      "summary": "What a 0–2 year candidate is expected to know cold.",
      "qa": [
        { "q": "Difference between String and &str?", "a": "Concise high-signal answer, then the caveat.", "tags": ["types"] }
      ],
      "challenges": [
        {
          "title": "Deduplicate while preserving order",
          "statement": "...",
          "hints": ["...", "..."],
          "solution": "fn dedupe(v: Vec<&str>) -> Vec<&str> { ... }",
          "lang": "rust",
          "complexity": "Time O(n), space O(n) for the seen set."
        }
      ],
      "systemDesign": [
        { "prompt": "Design a rate limiter for...", "talkingPoints": ["...", "..."] }
      ],
      "redFlags": ["Says 'it just works' about memory safety without naming the mechanism"],
      "proTips": ["Interviewers ask follow-ups about lifetimes because it reveals how you reason about ownership."]
    }
  ]
}
```

Rules:
- Levels: `junior`, `mid`, `senior`. Each needs `qa`, `challenges`, `systemDesign`, `redFlags`, `proTips`.
- 8–15 `qa` entries per level; 2–4 challenges; 2–3 design prompts.
- `complexity` is required on every challenge and must state both time and space.

---

## Cross-file integrity

Before finishing Phase 2, check:

1. Every `quizzes.quizzes[].moduleIds` id resolves in `curriculum.json`.
2. Module `id`s are unique and stable across regeneration (progress lives in `localStorage` keyed by them).
3. No `null`, `""`, `"TBD"`, `"..."` in any content field — except inside code samples where a literal is intended.
4. Every shell command has both `linux` and `windows` (or is genuinely identical). No command relies on a Bash-only construct while claiming cross-platform support.
5. Every module has `plainSummary`, `analogy`, and a `terminal` with at least 3 commands whose output is authored.
6. Every `terminal.commands[].name` also appears in the module's prose or examples — the console teaches the lesson, it is not a separate toy.
7. All four files parse: `node -e "JSON.parse(require('fs').readFileSync('src/data/curriculum.json'))"` and repeat per file.
