# ts-vitest1-npm--workspaces

Branch `ts-vitest1-npm--workspaces` of `automationqa-testing/wb-micro-fixtures`.

TypeScript npm-workspaces fixture (`packages/*`, `services/*`), Vitest 1.6.1, with planted non-product files that stryker-ts must not mutate.

## What is in it

- Members: `packages/domain/src/{price,text,index}.ts`, `services/orders/src/{cart,index}.ts` (each member has a `package.json`).
- Planted, must NOT be mutated: `packages/domain/src/sample-fixture.ts` (fixture inside a product folder), `tools/seed-data.ts` (helper script outside the members), `compliance-fixtures/policy.ts` (fixtures folder), `vitest.config.ts` (config).
- Tests: `packages/domain/test/*.test.ts`, `services/orders/test/cart.test.ts`: 7 Vitest tests.

## Used by

TDL-165.

## Run the tests locally

```sh
npm ci            # installs from package-lock.json
npm test          # 7 passed, about 1 second
```

## Checks done when it was built

- Measured locally with the dev functions `node_source_roots` and `_ts_mutate_patterns`, globs expanded with minimatch (not a Stryker run): roots `packages/domain/src`, `services/orders/src`; files to mutate: `packages/domain/src/index.ts`, `price.ts`, `text.ts`, `services/orders/src/cart.ts`, `index.ts` (5 files). None of the planted files.
- Measured locally: Stryker 8.7.1 (image Vitest 1 set) with those patterns: "Found 5 of 19 file(s) to be mutated", 55 mutants, report lists `packages/domain/src/price.ts`, `text.ts`, `services/orders/src/cart.ts` (the index files have no mutants), exit 0, 29 s.
