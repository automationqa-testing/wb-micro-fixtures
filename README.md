# py-micro--vendored-js

Branch `py-micro--vendored-js` of `automationqa-testing/wb-micro-fixtures`.

`py-micro` (lane python) plus copied-in jQuery only. The repository has NO JavaScript of its own.

## What is in it

- Everything of `py-micro` unchanged (Python 3.12 package `src/pymicro`, 8 pytest tests).
- Added: `vendors/jquery/jquery.js` (jQuery 3.7.1 `dist/jquery.js`) and `static/js/jquery.min.js` (jQuery 3.7.1 `dist/jquery.min.js`, licence header), both unchanged from npm `jquery@3.7.1`.

## Used by

TDL-284 (JavaScript must not be detected), TDL-167 (no ESLint on library code).

## Run the tests locally

```sh
python3.12 -m venv .venv && . .venv/bin/activate
pip install pytest==8.4.2
pytest -q          # 8 passed
```

## Checks done when it was built

- Measured locally with the dev language detection (`scan_workspace`, master catalogues bound as in the unit tests): Python 7 files, no JavaScript.
- Built on the python lane's `py-micro` as it was in the output folder on 22 Dec 2026; if `py-micro` changes, rebuild this branch from it.
