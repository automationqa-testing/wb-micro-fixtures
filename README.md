
# wb-py-micro (branch `py-micro`)

Tiny Python 3.12 fixture for whitebox scanner retests. A scan of a repository this size takes minutes, not hours.

- Package `src/pymicro`: `mathops.py`, `textops.py`, `inventory.py` (no third-party runtime dependency).
- Tests: `tests/`, 8 pytest tests.
- `requirements.txt` pins pytest only, so pip-audit and pip-outdated have one input.
- `.python-version` is 3.12.
- The platform lints only `src/` (it leaves `tests/` out). There, pylint with the platform rule file reports 0 messages: a clean report. (Run on `src` and `tests` together, it reports 8 missing docstrings in `tests/`; the platform does not do that.)

Used by: TDL-324 (pylint task status). Base of every `py-micro--*` trait branch.

## Run the tests locally

```sh
python3.12 -m venv .venv
. .venv/bin/activate
pip install pytest==8.4.2
pytest -q          # expected: 8 passed, in about 1 second
```
Use the `pytest` command (not `python -m pytest`).
