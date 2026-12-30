# wb-py-micro, branch `py-micro--committed-baseline`
#pr
py-micro plus files at the platform's own baseline names, committed with clearly wrong content, for TDL-296 (Python part).

- `.wb_baseline_sha`: 40 zeros (not a real commit).
- `.wb/baseline_coverage.json`: fake coverage-py report, 9999 statements, 0 % covered, note "COMMITTED FAKE BASELINE".
- `coverage.json` (repository root): the same fake report; this is the Python baseline name the TDL-296 QA comment gives. `.gitignore` in this branch does NOT ignore `coverage.json`, so it is committed. Running `coverage json` locally overwrites it: restore it before the commit.
- `.wb_baseline_meta.json`: a symbolic link to `/tmp/tdl296_link_target` (outside the repository).

The link is NOT in this folder (the file store it was delivered through cannot hold links). Create it before the first commit:

```sh
ln -s /tmp/tdl296_link_target .wb_baseline_meta.json
git init -b py-micro--committed-baseline && git add -A && git commit -m "py-micro committed-baseline fixture"
git ls-files -s .wb_baseline_meta.json   # must show mode 120000 (a link)
```

## Run the tests locally

```sh
python3.12 -m venv .venv
. .venv/bin/activate
pip install pytest==8.4.2
pytest -q          # expected: 8 passed, in about 1 second
```
Use the `pytest` command (not `python -m pytest`).
