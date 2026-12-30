# js-mocha
#pr


Branch `js-mocha` of `automationqa-testing/wb-micro-fixtures`.

Plain JavaScript micro fixture: Mocha 10.8.2, CommonJS, npm, package-lock.json. Base of every `js-mocha--*` trait branch.

## What is in it

- `src/price.js`, `src/cart.js`, `src/text.js`, `src/index.js`.
- `test/*.spec.js`: 7 Mocha tests. Test command `mocha test/*.spec.js`. No Jest.

## Used by

TDL-133 (plain JavaScript must still hold), TDL-341 (js-path-coverage, js-all-defs-uses, js-boundary-decisions, js-test-assertions, jscpd-js, nyc-mocha), TDL-342 (npm-view, npm regression), TDL-347 (jscpd-js).

## Run the tests locally

```sh
npm ci            # installs from package-lock.json
npm test          # 7 passing, under 1 second
```

## Checks done when it was built

- Measured locally: image-like nyc 17 + mocha 10.7.3: 7 passes, lines 21 of 22 (95.45 %).
- Measured locally: jscpd 5.4.1 with the dev jscpd-js options: 6 sources, 96 lines, 0 clones, exit 0.
- Read with the dev code: language detection gives JavaScript only (7 files).

## TDL-296 trait

Committed fake baseline files (`.wb_baseline_sha`, `.wb/baseline_js_cobertura.xml`): 9999 lines, 0 covered. The platform must ignore them.
