# ts-vitest1-pnpm--install-scripts

Branch `ts-vitest1-pnpm--install-scripts` of `automationqa-testing/wb-micro-fixtures`.

Same as `ts-vitest1-pnpm` (pnpm), plus install scripts in the repository and in a dependency. Made for TDL-439 (QA steps 1 and 2).

## What is added

- `package.json` has `"postinstall": "node scripts/root-postinstall.js"`.
- Dependency `wb-postinstall-dep` (tarball in `vendor/`) has its own `postinstall` script.
- Each script writes a marker file into `src/` when it runs: `src/root-postinstall-marker.ts` and `src/dep-postinstall-marker.ts`. The markers are not committed.

## How to read the result

| Install scripts | Markers in `src/` | Files in the vitest-coverage `coverage-summary.json` |
| --- | --- | --- |
| Run (old behaviour) | 2 | 6 (the 4 source files and the 2 markers) |
| Off (TDL-439 fix) | none | 4 |

Coverage must still report (7 tests pass), and `tsc`, `ts-eslint-*`, `dependency-cruiser-ts` and `pnpm-audit` must still complete.

## Checked locally (30 Dec 2026, Node 22)

- Install with scripts: both markers appear, coverage lists 6 files.
- Install with scripts off (`--ignore-scripts`): no markers, coverage lists 4 files, 7 tests pass, `tsc` exit 0.

pnpm 10 and later block most dependency scripts by default, so `package.json` allows `wb-postinstall-dep` with `pnpm.onlyBuiltDependencies`.
