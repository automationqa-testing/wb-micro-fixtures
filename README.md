# wb-py-micro, branch `py-micro--history`

py-micro with a short git history instead of one commit. The files are exactly those of `py-micro`; only the history differs.

History (built by `cross-make-history.py`, newest last, one hour apart, the newest at build time):

1. `Add pymicro math and text helpers with tests`
2. `Add Inventory with tests`
3. `fix: mean() of an empty list raises ValueError` (changes `src/pymicro/mathops.py` and `tests/test_mathops.py`)
4. `Add README`

Used by: TDL-339 (git trust inside tool Jobs: trufflehog, git-churn), TDL-97 (Defect Prediction / Fault Probability Modeling: one fix commit).

## Push it with its history

The folder has no git metadata. Build the history, then push:

```sh
python3 cross-make-history.py fixtures/py-micro--history /tmp/py-micro--history
cd /tmp/py-micro--history
git remote add origin https://github.com/automationqa-testing/wb-micro-fixtures.git
git push -u origin HEAD:py-micro--history
```

## Run the tests locally

```sh
python3.12 -m venv .venv
. .venv/bin/activate
pip install pytest==8.4.2
pytest -q          # expected: 8 passed, in about 1 second
```
