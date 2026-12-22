# cs-micro--lockfiles

Branch `cs-micro--lockfiles` of `automationqa-testing/wb-micro-fixtures`.

## What it is for

Trait of cs-micro. Planted: `<RestorePackagesWithLockFile>true</RestorePackagesWithLockFile>` in both .csproj files and `src/MicroShop/packages.lock.json` (the library has no NuGet packages, so its lock file is `{"version": 1, "dependencies": {"net8.0": {}}}`). The test project has NO committed lock file: its lock file needs package hashes that only `dotnet restore` can write correctly, and NuGet writes it itself at restore time.

## Tickets

TDL-337 (fallback when the dev-proven branch cannot be used).

## Run the tests locally (needs the .NET 8 SDK)

```
dotnet test MicroShop.sln
```

Expected: 7 tests pass (6 test methods, one with 2 cases) in a few seconds.
**Not built here:** this fixture was written on a machine without .NET. The C# files were parse-checked with semgrep 1.95.0 only; `dotnet build` and `dotnet test` were not run. Run them once before you push.

Platform's analysis-unit discovery, measured on the code before the TDL-337 fix (dev 10d38166b): this branch gives 2 units (`root`, `src.MicroShop`); cs-micro gives 1 (`root`).
