# wb-py-micro, branch `py-micro--iac-terraform`

py-micro plus one Terraform file, `infra/main.tf` (one `aws_s3_bucket`), for TDL-74 Check 1.
checkov 3.2.334 scans it (1 resource, 4 passed, 7 failed checks) and none of its checks names CIS, so the CIS row has nothing to score. Never applied: no credentials, no backend.

## Run the tests locally

```sh
python3.12 -m venv .venv
. .venv/bin/activate
pip install pytest==8.4.2
pytest -q          # expected: 8 passed, in about 1 second
```
Use the `pytest` command (not `python -m pytest`).
