# wb-py-micro, branch `py-micro--iac-compose-only`
#pr
py-micro plus one Docker Compose file, `docker-compose.yml`, for TDL-74 Check 2.
checkov 3.2.334 finds no resource in this repository (it is skipped as "no IaC files"). kics supports Docker Compose, so kics should complete. Never started by anyone.

## Run the tests locally

```sh
python3.12 -m venv .venv
. .venv/bin/activate
pip install pytest==8.4.2
pytest -q          # expected: 8 passed, in about 1 second
```
Use the `pytest` command (not `python -m pytest`).
