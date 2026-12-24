# py-micro--hanging-testbbb

Trait branch of `py-micro`: the same project with one additional pytest that sleeps for 24 hours and never finishes.

## Used by

- TDL-196: whitebox pipeline must hit the test-run deadline when a test never returns.

## Planted item

`tests/test_hang.py`: `test_this_test_never_returns()` calls `time.sleep(86400)` so any full `pytest` run blocks until the worker deadline.

## Run locally

```sh
python3.12 -m venv .venv
. .venv/bin/activate
pip install pytest==8.4.2
pytest -q          # does not return (blocked on test_this_test_never_returns)
pytest -q --deselect tests/test_hang.py::test_this_test_never_returns
```

With the deselect, expected output:

```
........                                                                 [100%]
8 passed, 1 deselected in 0.05s
```

Use the `pytest` command (not `python -m pytest`).

## Not included on purpose

No changes to `src/`, no changes to the existing eight tests, no extra dependencies beyond pytest on the base fixture.
