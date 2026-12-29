# py-micro--radon-fails

Trait branch of `py-micro` in `automationqa-testing/wb-micro-fixtures`.

## Used by

TDL-345 (backup tools): the main Python tool `radon` must fail, so the platform starts its backup tool `lizard`.

## Planted item

- `radon.cfg` (new): a text file with no `[section]` header, so it is not a valid INI file.
  radon reads `radon.cfg` from the current folder when it starts, so it stops with
  `configparser.MissingSectionHeaderError` (exit 1) before it writes any report.
- No other tool reads `radon.cfg`. lizard, pylint, pytest and the rest run as on `py-micro`.

## Removed to keep the scan small

- `requirements.txt` (it only pinned `pytest==8.4.2`). This should drop `pip-audit` and `pip-outdated`
  from the plan (27 tasks on `py-micro`, about 25 expected here; to be confirmed by a scan).
  pytest is still declared in `pyproject.toml` under the `test` extra.

## Run locally

```sh
python3.12 -m venv .venv
. .venv/bin/activate
pip install radon==6.0.1 lizard pytest==8.4.2
radon cc -j src     # expected: MissingSectionHeaderError, exit 1, no JSON
lizard src          # expected: works, exit 0 (8 functions)
pytest -q           # expected: 8 passed
```

Measured on 29 Dec 2026 with radon 6.0.1, lizard 1.26.2, pylint 4.2.1 and pytest 8.4.2 (Python 3.13):
radon cc and radon mi exit 1 with no report; lizard and pylint exit 0; pytest 8 passed.
Without `radon.cfg`, radon writes its normal JSON report.

## What to check after a scan (TDL-345)

1. `radon` ends as **failed** (no report).
2. One `lizard` task has "fallback of" set to the radon task id.
3. No `Decimal`, `completion.fallback_evaluation_failed` or `FROZEN_RETRY_MISSING` in the run.

Not measured: how the platform starts radon. If it calls radon's Python functions directly instead of
the `radon` command, `radon.cfg` is not read and radon will complete.

## Not included on purpose

No change to `src/` or `tests/`. No other trait.
