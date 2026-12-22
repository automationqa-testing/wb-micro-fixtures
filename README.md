# wb-js-mocha, branch `js-mocha--install-fails`

js-mocha (JavaScript, Mocha 10, npm, package-lock.json) whose package install fails on purpose, for TDL-178.

- Planted: one devDependency in `package.json`: `"ms": "0.0.0-wb-marker-tdl178"`. That version of the real package `ms` does not exist. `package-lock.json` is the base's, unchanged, so it does not list it.
- Effect: `npm ci` and `npm install` both stop with `npm error notarget No matching version found for ms@0.0.0-wb-marker-tdl178.` Every JavaScript tool that needs `node_modules` fails.
- The marker `wb-marker-tdl178` must appear only in the worker log, never in a task's failure reason (the platform's reason is the fixed `package install failed`).

## Run it locally

```sh
npm ci --ignore-scripts      # expected: exit 1, "No matching version found for ms@0.0.0-wb-marker-tdl178"
npm install --ignore-scripts # expected: exit 1, same text (ETARGET)
```
Measured 22 Dec 2026 with Node 22 / npm 10 through the registry: both exit 1 with that text. Remove the planted line and `npm ci && npm test` runs the base Mocha tests.
