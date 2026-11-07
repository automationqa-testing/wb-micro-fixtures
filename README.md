# wb-py-micro, branch `py-micro--perf-churn`

py-micro plus one performance-critical module and a dated history, for TDL-91 (Churn Score, Performance Modules).

- Planted: `src/pymicro/perf/cache.py`, exactly 100 lines (an LRU cache). The folder name `perf` is what marks it as performance critical. There is no `perf/__init__.py`, so no second file counts.
- `tests/test_perf_cache.py`: 2 tests (test files are not counted).
- History (built by `cross-make-history.py`): commit 1 dated 45 days before commit 2; commit 2 (the newest, at build time) rewrites 5 docstring lines of `cache.py`.
- In the 30 days before the newest commit: 5 lines added + 5 deleted = 10 changed lines of 100. Churn 10 %, expected row value 100 - 3 x 10 = 70.

## Push it with its history

```sh
python3 cross-make-history.py fixtures/py-micro--perf-churn /tmp/py-micro--perf-churn
cd /tmp/py-micro--perf-churn
git remote add origin https://github.com/automationqa-testing/wb-micro-fixtures.git
git push -u origin HEAD:py-micro--perf-churn
```
Do not add commits to this branch later: the window is the 30 days before the newest commit.

## Run the tests locally

```sh
python3.12 -m venv .venv
. .venv/bin/activate
pip install pytest==8.4.2
pytest -q          # expected: 10 passed, in about 1 second
```
