# cs-micro--planted-loops

Branch `cs-micro--planted-loops` of `automationqa-testing/wb-micro-fixtures`.

## What it is for

Trait of cs-micro. Planted: `src/MicroShop/Perf.cs` with three loop shapes: a `File.ReadAllText` inside `foreach` (PERF-1, line 14), three nested `for (int i = 0; ...)` loops with `List.Add` (PERF-6, lines 25-31), and `foreach` inside `for` with `List.Add` (line 47). `Cart.Subtotal()` (one simple `foreach`) is the no-finding control.

## Tickets

TDL-210 (C# half).

## Run the tests locally (needs the .NET 8 SDK)

```
dotnet test MicroShop.sln
```

Expected: 7 tests pass (6 test methods, one with 2 cases) in a few seconds.
**Not built here:** this fixture was written on a machine without .NET. The C# files were parse-checked with semgrep 1.95.0 only; `dotnet build` and `dotnet test` were not run. Run them once before you push.

Measured here: semgrep 1.95.0 with the platform's `semgrep-perf-static.yaml` gives 4 results on `Perf.cs`: cs-file-io-in-loop line 14, cs-triple-for line 25, cs-list-add-nested-loop lines 31 and 47; 0 results on cs-micro.
