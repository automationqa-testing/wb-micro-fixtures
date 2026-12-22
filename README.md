# ts-vitest1-npm--tsconfig-references

Branch `ts-vitest1-npm--tsconfig-references` of `automationqa-testing/wb-micro-fixtures`.

`ts-vitest1-npm` with a references-only root `tsconfig.json` (`"files": []` + `"references"`), as hono has, plus planted findings that only the referenced project shows.

## What is in it

- `tsconfig.json`: `{"compilerOptions": {"target": "ES2022"}, "files": [], "references": [{"path": "./tsconfig.lib.json"}]}`. On its own it compiles nothing. The `target` is there only so the platform can detect the language version from the root tsconfig; it does not change what is compiled.
- `tsconfig.lib.json` (extends `tsconfig.base.json`, `composite: true`): includes `src`, `test`, `vitest.config.ts`.
- `src/report.ts` (planted): a type error (`const reportVersion: number = "1.0"`, TS2322), an unused export (`unusedHelper`), the same string 3 times (`sonarjs/no-duplicate-string`) and `new RegExp(kind)` (`security/detect-non-literal-regexp`).

## Used by

TDL-139.

## Run the tests locally

```sh
npm ci            # installs from package-lock.json
npm test          # 7 passed, about 1 second (Vitest does not type-check, so the planted type error does not fail the tests)
```
`npx tsc -b` reports the planted TS2322 (exit 1 or 2). That is intended.

## Checks done when it was built

- Measured locally: `tsc -p tsconfig.json`: exit 0, nothing checked (the defect). `tsc -p tsconfig.lib.json --noEmit --noUnusedLocals`: `src/report.ts(5,14): error TS2322`.
- Measured locally: ts-prune 0.10.3 `-p tsconfig.json`: no output (the defect). `-p tsconfig.lib.json`: 11 lines, including `unusedHelper`, `describeTotals`, `reportVersion`.
- Read with the dev code: projects = (`tsconfig.lib.json`,), ESLint parser option `projectService:true`.
- Measured locally: ESLint 9.39.5 + parser 8.68.0 with `projectService:true` and the dev SonarJS / security rule files: 9 files linted, no parsing error, `sonarjs/no-duplicate-string` line 15 and `security/detect-non-literal-regexp` line 16.
