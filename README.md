# ts-vitest1-npm--planted-loops

Branch `ts-vitest1-npm--planted-loops` of `automationqa-testing/wb-micro-fixtures`.

## What it is for

Trait of ts-vitest1-npm (lane node's base as it was on 22 Dec 06:40 UTC; re-synced by the checker, all files except README.md and src/perf.ts are identical to the base). Planted: `src/perf.ts` with three loop shapes: a `readFileSync` call inside `for...of` (PERF-1, line 12), three nested `for (let i = 0; ...)` loops with `push` (PERF-6, lines 21-24), and `for...of` inside `for...of` with `push` (line 36). It uses a small `FileStore` interface instead of `node:fs`, so `tsc` needs no @types/node.

## Tickets

TDL-210 (TypeScript half).

## Run the tests locally (needs Node 20+ and npm)

```
npm ci
npm run typecheck
npx vitest run
```

Measured on 22 Dec 2026 after the re-sync (Node 22, npm 10): `npm ci` 1 s, `tsc` clean, 7 tests pass in about 1 s.
Measured here: semgrep 1.95.0 with the platform's `semgrep-perf-static.yaml` gives 4 results on `src/perf.ts`: ts-file-io-in-loop line 12, ts-triple-for line 21, ts-push-nested-loop lines 24 and 36; 0 results on the base `src/`.
