# js-two-units

Branch `js-two-units` of `automationqa-testing/wb-micro-fixtures`.

Two separate JavaScript units in one small repository. Each has its own `package.json` and `package-lock.json`. There is no `package.json` in the root.

## What is in it

- `integration/`: the small unit. Six small packages, 7 installed, no tests. Its tool runs end within seconds.
- `javascript/`: the main unit. Same code and 7 Mocha tests as branch `js-mocha`, 70 installed packages.

## Used by

TDL-205 and TDL-342: a tool that ended within about 30 seconds could lose its result.

## Expected after the fix (pull request 1564)

- `npm-view` and `license-checker` complete for `integration/` and for `javascript/`.
- `npm-view` is not failed with "no successful results".
- `license-checker` is not skipped with `no_installed_dependency_tree`.
- `integration/` has no tests, so test and coverage tools can be not applicable there.

## Checked locally before push

- `npm ci` in both units: OK. `npm test` in `javascript/`: 7 passed.
- Dev's unit detection: two units, `integration` and `javascript`.
- Dev's own runners: npm-view 7 of 7 and 70 of 70 packages; license-checker 7 and 71 entries.
