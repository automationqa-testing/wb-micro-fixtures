# wb-py-micro, branch `py-micro--iac-compose-only`

py-micro plus IaC files for **TDL-74 Check 2** (checkov **skipped**, kics **completed**).

| File | Role |
|------|------|
| `docker-compose.yml` | kics scans Docker Compose; checkov has no Compose framework → skipped as no IaC for checkov |
| `infra/k8s.yaml` | Ensures the **IaC tool lane is planned** on dev (compose-only at root did not dispatch checkov/kics). kics scans this manifest; **no `.tf` files** so checkov still skips. |

Expected tasks: **checkov** = skipped (no Terraform / no checkov-target files), **kics** = completed.

## Run the tests locally

```sh
python3.12 -m venv .venv
. .venv/bin/activate
pip install pytest==8.4.2
pytest -q          # expected: 8 passed, in about 1 second
```
Use the `pytest` command (not `python -m pytest`).