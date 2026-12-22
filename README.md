# wb-py-micro, branch `py-micro--shadow-json`

py-micro plus a HARMLESS marker file `json.py` at the repository root, for TDL-295.

`json.py` has the name of a standard module. If a scanner starts `python -c ...` in this folder without isolated mode (`-I`), Python loads this file. It then only:
1. prints `TDL295-MARKER imported-from-checkout argv=[...] cwd=...` to stderr,
2. appends the same line to `<temp folder>/tdl295_ran`,
3. hands over the real `json`, so the program keeps working.
No network, no other files. `argv=['-c']` means a `python -c` start (the bug). `argv=['-m', ...]` is a tool that runs the tests (accepted limit).

Check locally: `python3 -c "import json"` prints the marker; `python3 -I -c "import json"` prints nothing.

## Run the tests locally

```sh
python3.12 -m venv .venv
. .venv/bin/activate
pip install pytest==8.4.2
pytest -q          # expected: 8 passed, in about 1 second
```
Use the `pytest` command (not `python -m pytest`).
