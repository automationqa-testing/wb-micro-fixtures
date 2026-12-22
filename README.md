# js-mocha--vendored-js

Branch `js-mocha--vendored-js` of `automationqa-testing/wb-micro-fixtures`.

`js-mocha` plus copied-in jQuery and two minified files: one library, one the repository's own.

## What is in it

- `vendors/jquery/jquery.js`: jQuery 3.7.1 (`dist/jquery.js` of npm `jquery@3.7.1`, unchanged). Library folder.
- `public/js/jquery.min.js`: jQuery 3.7.1 minified (`dist/jquery.min.js`, unchanged), outside the library folder; its first comment names a version and a licence.
- `public/js/app.min.js`: the repository's OWN minified file, no header comment; contains `var` and `n==0` so ESLint has findings on it.

## Used by

TDL-167 (ESLint, ESLint security, SonarJS, oxlint skip library code), TDL-284 (regression: JavaScript is still detected), TDL-347 (jscpd-js on a repository with duplicates: jscpd exits 1 and the task must still complete).

## Run the tests locally

```sh
npm ci            # installs from package-lock.json
npm test          # 7 passing, under 1 second
```

## Checks done when it was built

- Measured locally with the dev `_discover_targets`: ESLint files = `public/js/app.min.js`, `src/*.js` (4), `test/*.spec.js` (3). No `vendors/` file, no `jquery.min.js`.
- Measured locally with the dev `library_build_files` (oxlint extra ignores): `public/js/jquery.min.js`.
- Measured locally: ESLint 9.39.5 with the dev base rule file on that list: 58 messages, 14 on `app.min.js` (incl. `eqeqeq`, `no-var`). Passing `jquery.min.js` too would add 5,403.
- Measured locally with the dev language detection: JavaScript, 8 files (7 own + `app.min.js`).
- Measured locally: jscpd-js (not part of TDL-167) still reads the jQuery files: 10,812 lines.
- Measured locally (checker, 22 Dec): jscpd 5.4.1 with the dev jscpd-js options and `jscpd.json` (threshold 0): exit 1, report written, 2 clone pairs, 10,812 lines, 0.24 %.
