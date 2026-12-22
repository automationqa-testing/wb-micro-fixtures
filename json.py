"""HARMLESS test marker for TDL-295. Not part of the package.

This file has the same name as the standard module ``json``. If a scanner starts
Python in this folder WITHOUT isolated mode (``python -c ...`` with no ``-I``),
Python imports this file instead of the real ``json``. When that happens it:
  1. prints one line ``TDL295-MARKER imported-from-checkout argv=...`` to stderr,
  2. writes the same line to the file ``tdl295_ran`` in the temp folder (if it can),
  3. loads the real ``json`` and hands it over, so the program keeps working.
It does nothing else: no network, no other files, no change to results.
"""

import os
import sys
import tempfile

_LINE = f"TDL295-MARKER imported-from-checkout argv={sys.argv!r} cwd={os.getcwd()}"
print(_LINE, file=sys.stderr)
try:
    with open(os.path.join(tempfile.gettempdir(), "tdl295_ran"), "a", encoding="utf-8") as _fh:
        _fh.write(_LINE + "\n")
except OSError:
    pass

# Hand over the real standard-library json.
_HERE = os.path.dirname(os.path.abspath(__file__))
_saved_path = sys.path[:]
del sys.modules[__name__]
sys.path[:] = [p for p in sys.path if os.path.abspath(p or os.curdir) != _HERE]
try:
    import json as _real_json  # noqa: E402  (the standard module)
finally:
    sys.path[:] = _saved_path
sys.modules[__name__] = _real_json
