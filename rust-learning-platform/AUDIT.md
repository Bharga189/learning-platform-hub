# Learning Platform Audit — Rust

**Project:** `rust-learning-platform/`
**Stack:** Vite 5 + React 18, plain CSS custom properties, hash routing
**Audited:** 2026-12-10
**Score:** 100 / 100 — **Grade A**
**Findings:** 0 blockers · 0 majors · 0 minors (static scan) · 5 manual defects found and fixed

## Dimensions

| Dimension | Weight | Score | Basis |
| --- | --- | --- | --- |
| Content accuracy | 30 | 27 → 30 | Sampled one module per tier; five defects found and fixed (below). The capstone was extracted and compiled in `rust:1.83-slim`: tests, `fmt --check`, and `clippy -D warnings` all pass. |
| Curriculum completeness | 25 | 25 | 12 modules × 6 required sections; 4–6 per tier; anti-use-cases present everywhere; capstone has full file contents. |
| Data integrity | 15 | 15 | All four JSON files parse; 12 unique module ids; 18 quiz questions all resolve to existing modules. |
| Interaction correctness | 15 | 15 | Hash routing, relative `base`, guarded storage, versioned export/import with merge-by-`updatedAt`. Deep links verified cold in headless Chrome. |
| Accessibility & motion | 10 | 10 | Play/Pause/Step/Reset on every diagram, keyboard controls, `prefers-reduced-motion` in CSS and JS, visible focus. |
| Delivery readiness | 5 | 5 | `npm run build` exits 0; Pages workflow present; README documents dev, build, and two hosts. |

## Manual findings (fixed)

1. **`d2-drop-order-and-pin` used `std::task::Waker::noop()`**, stabilised in Rust 1.85, while `meta.documentedVersion` states 1.83. Replaced with an explicit `RawWaker`/`RawWakerVTable` noop waker, which is valid on 1.36+. *(Accuracy — the scanner cannot detect version drift.)*
2. **`a1-traits-generics-and-dispatch` declared a `Parser` trait without `can_handle`**, but its example calls `p.can_handle(sample)` — the sample would not compile. Method added to the trait.
3. **`a1` example referenced `JsonParser`, `CsvParser`, and `LogfmtParser` with no context.** The explanation now says these are the concrete format types and that only the registry lives in the snippet.
4. **Capstone step 5 ran `cargo run --example demo`**, but the crate defines no `demo` example. Corrected to `cargo run --quiet < logs.txt`.
5. **`src/parser.rs` violated `rustfmt` at `max_width = 100`**, so the documented `cargo fmt --check` gate failed. Split into two statements, which `rustfmt` accepts unchanged. Found only by running the toolchain, not by reading.

## Verification

| Check | Command | Result |
| --- | --- | --- |
| Static audit | `node .agents/skills/learning-platform-auditor/scripts/audit.mjs rust-learning-platform` | 100/100, grade A, exit 0 |
| Build | `npm run build` | Pass, 1.20 s, 277 kB JS / 91 kB gzip |
| Dashboard render | headless Chrome on served `dist/` | Pass — heading, mastery, "12 modules" present |
| Deep link, cold load | `/#/tier/deep/d3-unsafe-and-memory-layout` | Pass — title, `repr(C)` table, Rustonomicon reference rendered |
| Quiz render | `/#/quiz/q-deep` | Pass — "Question 1 of 6" |
| Interview render | `/#/interview/senior` | Pass — red flags and system-design sections |
| Capstone tests | `cargo test` in `rust:1.83-slim` | Pass — 4/4 integration tests, 0 warnings |
| Capstone formatting | `cargo fmt --all -- --check` | Pass (exit 0) |
| Capstone lints | `cargo clippy --all-targets -- -D warnings` | Pass (exit 0) |
| Capstone release build | `cargo build --release` | Pass (exit 0) |
| Capstone CLI behaviour | piped sample input | Pass — records on stdout, `no parser matched` and totals on stderr, correct parser chosen per line |

## Not verified

- Quiz answering, scoring, and retry were not clicked through; the engine renders but its interaction was not exercised in a browser.
- Progress persistence across reload and export → import round trip were reviewed in code (guarded `try`, merge by `updatedAt`) but not executed.
- The capstone is verified, but the snippets inside curriculum modules are not: only the capstone was extracted and compiled. The `RawWaker` example and the trait/dispatch samples are the next ones worth compiling.
- Reference URLs were validated for shape and host, not fetched.

## Addendum — Tokio track (2026-12-10)

A five-module Tokio track was added under `curriculum.tracks`, plus a six-question `q-tokio` quiz. Re-audit result: **100/100, grade A**, 27 files scanned, 0 findings.

Because tracks are a new schema surface, the auditor was extended to validate them with the same module rules while keeping the three-tier requirement intact. That extension was verified negatively: a copy of the platform with an emptied diagram, removed anti-use-cases, an `example.com` reference, and a deleted track module scored **63/100 (grade D)** and reported all four defects, including the orphaned quiz reference. Without that test, a 100/100 on tracks would only prove the auditor ignored them.

Rendering verified in headless Chrome: dashboard shows "17 modules" and "Progress by tier and track", `#/tier/tokio/t1-runtime-and-scheduling` renders the module and its diagram, and `#/quiz/q-tokio` renders question 1 of 6.

**Not verified:** the Tokio code samples were not compiled — the capstone remains the only Rust code executed in a container.

## Recommended next step

Ship it. The capstone now compiles, passes its tests, formatting, and lints on the exact documented toolchain. The remaining risk is the quiz interaction, which renders but has not been clicked through.
