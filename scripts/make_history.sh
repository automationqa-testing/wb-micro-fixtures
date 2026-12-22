#!/bin/sh
# Run ONCE in the clone of this branch, after the first commit and before the push.
# It makes two commits:
#   1. adds src/pymicro/old_settings.py holding a second FAKE key pair (test only),
#   2. deletes that file again,
# so the second pair exists only in git history (the "removed secret" of TDL-162 / TDL-292).
# The fake values are written here as 4-character pieces, so this script itself holds
# neither the full value nor its first 8 characters.
set -eu
key=$(printf '%s' AKIA WMQH TGVG FGRH LSXA)
sec=$(printf '%s' EeNc b+rH phQ9 rDsb PKdJ nJHk ESzx ubGb y421 7cxo)
cat > src/pymicro/old_settings.py <<PY
"""Old settings. FAKE TEST VALUES ONLY (removed in the next commit)."""

AWS_ACCESS_KEY_ID = "$key"  # fake, test only
AWS_SECRET_ACCESS_KEY = "$sec"  # fake, test only
PY
git add src/pymicro/old_settings.py
git commit -q -m "Add old settings (fake key, test only)"
git rm -q src/pymicro/old_settings.py
git commit -q -m "Remove old settings"
echo "History made: the removed fake pair is in HEAD~1 only."
