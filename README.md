# ts-vitest1-npm--no-lockfile

Branch `ts-vitest1-npm--no-lockfile` of `automationqa-testing/wb-micro-fixtures`, cut from `ts-vitest1-npm` (commit `483eed7520`).

**One trait:** `package-lock.json` is removed (`package.json` still lists TypeScript 5.7.3).

`package.json` also has `"packageManager": "npm@10.9.2"`. Without it the scan was blocked with "Project type must be detected before analysis can run" (24 Dec), because the project type came only from the lockfile. The field names the package manager but not the TypeScript version, so the compiler version stays unknown.

## Used by

TDL-352 (TypeScript parser ranges). The planner reads the TypeScript compiler version only from a lockfile, so here it is unknown.

## Expected on dev

- Compiler version unknown, so compatibility is UNVERIFIED.
- tsc, ts-eslint-security, ts-eslint-sonarjs, dependency-cruiser-ts: run as before.
- No `PARSER_COMPATIBILITY_MISMATCH` shown.

## Checked locally before push

- `npm install` (no lockfile written): OK. `tsc --version`: 5.7.3. `tsc -p tsconfig.json`: OK. `vitest run`: 7 passed.
