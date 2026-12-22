# cs-micro--merge-history

Branch `cs-micro--merge-history` of `automationqa-testing/wb-micro-fixtures`.

## What it is for

Trait of cs-micro whose planted item is its **git history**: two feature branches merged with `--no-ff`. The files at the branch tip are cs-micro plus `tests/MicroShop.Tests/DiscountLimitsTests.cs`, a `DiscountLimits` class added to `Discount.cs`, `Cart.Clear()`, and `MidpointRounding.AwayFromZero` in `PriceCalculator.cs`. This folder holds the files of the FIRST commit only; the history is made by the script below.

## Tickets

TDL-147 (cs-side-effect on a repository with merge history).

## Run the tests locally (needs the .NET 8 SDK)

```
dotnet test MicroShop.sln
```

Expected: 7 tests pass on the first commit and 8 at the branch tip (the history adds `DiscountLimitsTests`), in a few seconds.
**Not built here:** this fixture was written on a machine without .NET. The C# files were parse-checked with semgrep 1.95.0 only; `dotnet build` and `dotnet test` were not run. Run them once before you push.

## How to make the history (run once, before you push)

Create the branch `cs-micro--merge-history` in a clone of wb-micro-fixtures as an orphan branch, so it holds no files of other branches (`git checkout --orphan cs-micro--merge-history && git rm -rfq .`), copy this folder's files to its root, commit them as one commit ("cs-micro base"), then run this in the clone (needs git, bash and python3). The script itself was run on 22 Dec 2026 (checker, measured): 8 commits, 2 merges, first-parent chain 5.

```bash
#!/usr/bin/env bash
# Run inside a clone of wb-micro-fixtures, on a new branch "cs-micro--merge-history"
# whose only commit holds the cs-micro files. Adds 2 feature branches merged with --no-ff.
set -euo pipefail
base=$(git rev-parse --abbrev-ref HEAD)

git checkout -q -b feature/discount-cap
cat >> src/MicroShop/Discount.cs <<'CS'

public static class DiscountLimits
{
    public const decimal MaxPercent = 50m;

    public static Discount Capped(decimal percent) => new(Math.Min(percent, MaxPercent));
}
CS
git commit -qam "Discount: add DiscountLimits.Capped"
cat > tests/MicroShop.Tests/DiscountLimitsTests.cs <<'CS'
using MicroShop;

namespace MicroShop.Tests;

public class DiscountLimitsTests
{
    [Fact]
    public void Capped_AboveMax_UsesMax()
    {
        Assert.Equal(50m, DiscountLimits.Capped(80m).Percent);
    }
}
CS
git add tests/MicroShop.Tests/DiscountLimitsTests.cs
git commit -qm "Tests: DiscountLimits.Capped"

git checkout -q "$base"
python3 - <<'PY'
p = "src/MicroShop/Cart.cs"
s = open(p).read()
s = s.replace("    public bool Remove(string item) => _lines.Remove(item);\n",
              "    public bool Remove(string item) => _lines.Remove(item);\n\n    public void Clear() => _lines.Clear();\n")
open(p, "w").write(s)
PY
git commit -qam "Cart: add Clear"
git merge -q --no-ff -m "Merge feature/discount-cap" feature/discount-cap

git checkout -q -b feature/tax-rounding
python3 - <<'PY'
p = "src/MicroShop/PriceCalculator.cs"
s = open(p).read()
s = s.replace("        return Math.Round(amount * (100m + taxRatePercent) / 100m, 2);\n",
              "        return Math.Round(amount * (100m + taxRatePercent) / 100m, 2, MidpointRounding.AwayFromZero);\n")
open(p, "w").write(s)
PY
git commit -qam "PriceCalculator: round half away from zero"
git checkout -q "$base"
git merge -q --no-ff -m "Merge feature/tax-rounding" feature/tax-rounding

echo "History note: merges only" >> README.md
git commit -qam "README: history note"
git branch -q -D feature/discount-cap feature/tax-rounding
git log --oneline --graph
```

Expected `git log --graph`: 8 commits, 2 merge commits, first-parent chain of 5 commits. Push the branch with its history (`git push origin cs-micro--merge-history`). Do not squash or rebase. Make the commits on the day you push: the platform fetches only the history of the 120 days before the newest commit.
History note: merges only
