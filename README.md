# js-mocha--pnpm

Branch `js-mocha--pnpm` of `automationqa-testing/wb-micro-fixtures`.

`js-mocha` with ONE change: installed with pnpm 12.30.1 instead of npm. `package-lock.json` is replaced by `pnpm-lock.yaml`
(two YAML documents) and `package.json` has `"packageManager": "pnpm@12.30.1"`. Code and tests are the same as `js-mocha`.

## What is in it

- `src/price.js`, `src/cart.js`, `src/text.js`, `src/index.js`; `test/*.spec.js`: 7 Mocha tests.
- `pnpm-lock.yaml` written by pnpm 12.30.1. No `package-lock.json`.

## Used by

TDL-342 (pnpm install in a JavaScript project: npm-ls, license-checker).

## Run the tests locally

```sh
corepack enable            # or: npm i -g pnpm@12.30.1
pnpm install --frozen-lockfile --ignore-scripts
pnpm test                  # 7 passing, under 1 second
```

## Checks done when it was built

- Measured locally: the dev pnpm command (`--frozen-lockfile --ignore-scripts --store-dir=.wb_pnpm_store ...`) exit 0 in 2 s; tests 7 passing.
- Read with the dev code: `choose_package_manager` picks pnpm for this branch and npm for `js-mocha`.
