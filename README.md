# ts-vitest1-npm
#pr
Branch `ts-vitest1-npm` of `automationqa-testing/wb-micro-fixtures`.

TypeScript micro fixture: Vitest 1.6.1, npm, package-lock.json. Base of every `ts-vitest1-npm--*` trait branch.

## What is in it

- `src/price.ts`, `src/cart.ts`, `src/text.ts`, `src/index.ts`: three small modules and an index.
- `test/*.test.ts`: 7 Vitest tests. `vitest.config.ts` at the root.
- `@vitest/coverage-v8` 1.6.1 is declared, so vitest-coverage uses the repository's own provider.
- Vitest is 1.x on purpose: stryker-ts then takes its Stryker 8.7.1 path (TDL-76, TDL-348).
- No Mocha and no Jest are declared: nyc-mocha (TypeScript) must be not applicable (`test_runner_unsupported`, TDL-133).
- No ESLint config of its own (the platform uses its own rule set).

## Used by

TDL-133 (vitest-only case), TDL-341 (ts-condition-probe, ts-path-coverage), TDL-347 (jscpd-ts), TDL-348 (stryker-ts on Vitest 1.x).

## Run the tests locally

```sh
npm ci            # installs from package-lock.json
npm test          # 7 passed, about 1 second
```
Type check: `npx tsc -p tsconfig.json` (no output, exit 0).

## Checks done when it was built

- Measured locally (22 Dec 2026, Node 22): `npm ci` then `npm test`: 7 passed in about 1 s. `tsc` exit 0.
- Measured locally: Stryker 8.7.1 (the image's Vitest 1 set, copied with `cp -a --no-preserve=mode,ownership`) on this fixture: exit 0, 55 mutants on `src/cart.ts`, `src/price.ts`, `src/text.ts`, 41 s.
- Measured locally: jscpd 5.4.1 with the dev jscpd-ts options: 6 sources, 92 lines, 0 clones.
- Read with the dev code: language detection gives TypeScript only (8 files).

## TDL-296 trait

Committed fake baseline files (`.wb_baseline_sha`, `.wb/baseline_ts_cobertura.xml`): 9999 lines, 0 covered. The platform must ignore them.
