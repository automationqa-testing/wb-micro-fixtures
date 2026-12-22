# ts-vitest1-pnpm

Branch `ts-vitest1-pnpm` of `automationqa-testing/wb-micro-fixtures`.

TypeScript micro fixture: the same code as `ts-vitest1-npm`, installed with pnpm 12.30.1. Its `pnpm-lock.yaml` holds TWO YAML documents (pnpm 11 and later write the package-manager document first).

## What is in it

- `package.json` has `"packageManager": "pnpm@12.30.1"`; that is what makes pnpm write the two-document lockfile.
- Same `src/`, `test/` (7 Vitest tests) and `vitest.config.ts` as `ts-vitest1-npm`. No `package-lock.json`.

## Used by

TDL-140 (cdxgen on a pnpm 11+ lockfile), TDL-342 (pnpm store permission).

## Run the tests locally

```sh
corepack enable            # or: npm i -g pnpm@12.30.1
pnpm install --frozen-lockfile --ignore-scripts
pnpm test                  # 7 passed, about 1 second
```
`--ignore-scripts` is what the platform uses; without it pnpm 12 exits 1 with ERR_PNPM_IGNORED_BUILDS (esbuild build script).

## Checks done when it was built

- Measured locally: `grep -n '^---' pnpm-lock.yaml` gives lines 1 and 177 (two documents).
- Measured locally: cdxgen 11.11.0 (`-t typescript .`) fails: `YAMLParseError: Source contains multiple documents`, no SBOM. cdxgen 12.9.3: SBOM with 156 components (vitest 1.6.1, typescript 5.7.3 among them).
- Measured locally: the dev pnpm command (`--frozen-lockfile --ignore-scripts --store-dir=.wb_pnpm_store ...`) exit 0 in 3 s; the store folder is `.wb_pnpm_store/v11`, the path in the dev error of TDL-342.
