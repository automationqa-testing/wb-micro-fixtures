# ts-vitest1-npm--planted-lint

Branch `ts-vitest1-npm--planted-lint` of `automationqa-testing/wb-micro-fixtures`.

`ts-vitest1-npm` plus ONE planted file: `src/compare.ts` (and its test).

## What is in it

- `src/compare.ts` line 4: `id == Number(raw)` (loose equality, rule `eqeqeq`).
- `src/compare.ts` line 8: `const value: any = ...` (rule `@typescript-eslint/no-explicit-any`).
- `src/compare.ts` line 13: `value == null`: must NOT be reported (`eqeqeq` "smart").
- `test/compare.test.ts`: 3 tests, so the file is real, tested code.

## Used by

TDL-208.

## Run the tests locally

```sh
npm ci            # installs from package-lock.json
npm test          # 10 passed, about 1 second
```

## Checks done when it was built

- Measured locally with ESLint 9.39.5, @typescript-eslint 8.68.0 and the dev rule file `eslint.ts.lint.config.cjs` (same flags as ts-eslint-sonarjs): exactly 2 messages, `eqeqeq` line 4 and `no-explicit-any` line 8. The base fixture gives 0 messages.
