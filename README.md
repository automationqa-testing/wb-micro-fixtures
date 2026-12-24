# ts-vitest1-npm--ts59

Branch `ts-vitest1-npm--ts59` of `automationqa-testing/wb-micro-fixtures`, cut from `ts-vitest1-npm` (commit `483eed7520`).

**One trait:** TypeScript is `5.9.3` instead of `5.7.3`, in `package.json` (exact pin) and in `package-lock.json` (`node_modules/typescript` resolves 5.9.3). Nothing else changes.

## Used by

TDL-352 (TypeScript parser ranges). 5.9 is above the declared maximum 5.7.

## Expected on dev

- tsc, ts-eslint-security, ts-eslint-sonarjs, dependency-cruiser-ts: left out with `PARSER_COMPATIBILITY_MISMATCH`.
- Other tools (for example biome, semgrep): still run.

Control: branch `ts-vitest1-npm` (TypeScript 5.7.3), where the four tools must run.

## Checked locally before push

- `npm ci` (npm 10.9.2): OK. `tsc --version`: 5.9.3. `tsc -p tsconfig.json`: OK. `vitest run`: 7 passed.
