# cs-micro
#pr


Branch `cs-micro` of `automationqa-testing/wb-micro-fixtures`.

## What it is for

.NET 8 base fixture: `MicroShop.sln` in the root with one class library (`src/MicroShop`: Cart, Discount, PriceCalculator) and one xUnit test project (`tests/MicroShop.Tests`). No central package management, no lock files, no Directory.Build files, no secrets.

## Tickets

TDL-195 (any C# repository), TDL-298 (the normal repository), TDL-147 (linear-history check), TDL-299 (the baseline scan).

## Run the tests locally (needs the .NET 8 SDK)

```
dotnet test MicroShop.sln
```

Expected: 7 tests pass (6 test methods, one with 2 cases) in a few seconds.
**Not built here:** this fixture was written on a machine without .NET. The C# files were parse-checked with semgrep 1.95.0 only; `dotnet build` and `dotnet test` were not run. Run them once before you push.

## TDL-296 trait

Committed fake baseline files (`.wb_baseline_sha`, `coverage.cobertura.xml`): 9999 lines, 0 covered. The platform must ignore them.
