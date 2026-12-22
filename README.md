# js-mocha--many-files

Branch `js-mocha--many-files` of `automationqa-testing/wb-micro-fixtures`.

`js-mocha` plus 39 generated source files, so stryker-js has more than 40 files and must sample.

## What is in it

- `src/core/score01.js` .. `score30.js`: 30 files (largest folder, more than 25).
- `src/utils/clamp01.js` .. `clamp06.js`: 6 files. `src/constants/limits1.js` .. `limits3.js`: 3 files.
- The 4 base files stay directly in `src/`. Total 43 source files.
- `test/core.spec.js` (30 tests) and `test/utils.spec.js` (6 tests) plus the 7 base tests: 43 tests.

## Used by

TDL-204.

## Run the tests locally

```sh
npm ci            # installs from package-lock.json
npm test          # 43 passing, under 1 second
```

## Checks done when it was built

- Measured locally with the dev `_mutation_scope`: files_total 43, files_mutated 25, partial run; 21 from `src/core`, 2 from `src/utils`, 2 directly in `src` (`cart.js`, `text.js`), 0 from `src/constants`.
- Measured locally: Stryker 9.6.1 + mocha-runner 9.6.1 with those 25 files: exit 0, 307 mutants (269 killed, 35 survived), 3 s.
- The base `js-mocha` (4 files) gets no sample.
