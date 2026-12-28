# wb-micro-fixtures — `PY_V312_JS_V20` (TDL-205)

Minimal slice of [twoLanguageRepos `PY_V312_JS_V20`](https://github.com/automationqa-testing/twoLanguageRepos/tree/PY_V312_JS_V20) to reproduce **[TDL-205](https://testable.atlassian.net/browse/TDL-205)**: `npm-view` / `license-checker` intermittently fail on the **second** JavaScript unit (`integration/`).

## What is included

| Path | Purpose |
| --- | --- |
| `javascript/` | First JS unit — full `package.json` + `package-lock.json` (large devDependency tree, same as upstream); minimal `src/index.js` only |
| `integration/` | Second JS unit — exact upstream copy: 6 runtime deps, `package-lock.json`, Node test harness |

Python corpus, Vite/Mocha sources, and synthetic tool triggers from the full repo are **omitted** on purpose; they are not required for the npm dependency tools on `integration/`.

## QA (TDL-205)

1. Scan this branch three times on dev.
2. On unit `integration/`, confirm `npm-view` and `license-checker` complete (not `retry_exhausted` / `no_installed_dependency_tree`).
