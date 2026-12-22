# ts-mocha

Branch `ts-mocha` of `automationqa-testing/wb-micro-fixtures`.

TypeScript micro fixture: Mocha 10.8.2 with ts-node 10.9.2, npm, package-lock.json. No nyc, no Vitest, no Jest.

## What is in it

- `src/price.ts`, `src/cart.ts`, `src/text.ts`, `src/index.ts`.
- `test/*.spec.ts`: 7 Mocha tests using `node:assert`.
- The repository's own test command is `mocha --require ts-node/register test/*.spec.ts`. nyc-mocha must read the spec and the loader from it (TDL-133).

## Used by

TDL-133 (nyc-mocha on TypeScript Mocha tests), TDL-341 (nyc-mocha writes its coverage).

## Run the tests locally

```sh
npm ci            # installs from package-lock.json
npm test          # 7 passing, a few seconds (ts-node compiles first)
```

## Checks done when it was built

- Measured locally with the dev functions: spec `test/*.spec.ts`, loader `--require <repo>/node_modules/ts-node/register/index.js` (full path).
- Measured locally with an image-like global nyc 17 + mocha 10.7.3 outside the repository: with the bare name `--require ts-node/register` it fails `Cannot find module 'ts-node/register'` (the fp-ts error); with the full path: 7 passes, lines 24 of 25 (96 %).
