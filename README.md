# wb-py-micro, branch `py-micro--fake-secrets`

py-micro plus FAKE secrets, for TDL-162, TDL-292 and TDL-294.
Every value here was generated at random for this test. None is a credential of any account. Never put a real secret here.

What is planted:
- `src/pymicro/settings.py`: a fake AWS-style key id and secret key, and a fake `password = "..."` (bandit B105 and the platform semgrep rule `python-hardcoded-secret` flag these lines).
- `src/pymicro/leak-AKIA....py`: a file whose NAME holds a third fake key id (pylint reports the file name).
- `infra/provider.tf`: the same fake pair as `settings.py`, in a Terraform `provider "aws"` block (checkov flags CKV_AWS_41, CKV_SECRET_2, CKV_SECRET_6; kics should flag it too). Never applied.
- `scripts/make_history.sh`: makes a second fake key pair exist ONLY in git history (added, then removed).

## Push (history is part of the fixture)

```sh
git init -b py-micro--fake-secrets && git add -A && git commit -m "py-micro fake-secrets fixture"
sh scripts/make_history.sh      # adds 2 commits: add old_settings.py, then remove it
git push <remote> py-micro--fake-secrets
```

## Run the tests locally

```sh
python3.12 -m venv .venv
. .venv/bin/activate
pip install pytest==8.4.2
pytest -q          # expected: 8 passed, in about 1 second
```
Use the `pytest` command (not `python -m pytest`).
