# cs-micro--build-breaks

Branch `cs-micro--build-breaks` of `automationqa-testing/wb-micro-fixtures`.

## What it is for

Trait of cs-micro. Planted: `src/MicroShop/Broken.cs`, which does not compile (CS0103: `HelperThatDoesNotExist` does not exist). Every C# tool that builds the solution, security-code-scan among them, fails; semgrep still reads the source and runs.

## Tickets

TDL-298 (a security scan that cannot run).

## Run the tests locally (needs the .NET 8 SDK)

```
dotnet test MicroShop.sln
```

Expected: the build FAILS with error CS0103 in `src/MicroShop/Broken.cs`. That is the point of this branch.
**Not built here:** this fixture was written on a machine without .NET. The C# files were parse-checked with semgrep 1.95.0 only; `dotnet build` and `dotnet test` were not run. Run them once before you push.
