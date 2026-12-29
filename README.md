# cs-micro--roslyn-fails

Trait branch of `cs-micro` in `automationqa-testing/wb-micro-fixtures`.

## Used by

TDL-345 (backup tools): the main C# tool `roslyn-analyzers` must fail, so the platform starts its backup tool `sonar-cs`.

## Planted item

- `src/MicroShop/MicroShop.csproj`: one `PackageReference` to `Wb.Fixture.Tdl345.PackageThatDoesNotExist` 1.0.0.
  The package does not exist on nuget.org, so `dotnet restore` fails with NU1101 and the C# compiler never runs.
  roslyn-analyzers reads the SARIF file that the compiler writes, so it has no report.

Why not a compile error: on `cs-micro--build-breaks` (a compile error, run 66f08dca, 29 Dec) roslyn-analyzers still
**completed**, because the compiler wrote a SARIF file that held the error. Here the compiler does not start.

Expected side effect: every C# tool that builds (sonar-cs, security-code-scan, altcover, coverlet, stryker-net,
csharp-perf-dependency) fails, as on `cs-micro--build-breaks`. For TDL-345 the backup task may end failed; its own reason is enough.

## Run locally (needs the .NET 8 SDK)

```
dotnet build MicroShop.sln -p:ErrorLog=roslyn.sarif
```

Measured on 29 Dec 2026 with .NET SDK 8.0.423: error NU1101 in both projects, `Build FAILED`, exit 1, and no `roslyn.sarif`.
Control: the same command on `cs-micro` writes `roslyn.sarif` (380 bytes), and `dotnet test` gives 7 passed.

## What to check after a scan (TDL-345)

1. `roslyn-analyzers` ends as **failed**.
2. One `sonar-cs` task has "fallback of" set to the roslyn-analyzers task id.
3. No `Decimal`, `completion.fallback_evaluation_failed` or `FROZEN_RETRY_MISSING` in the run.

Not measured: a scan on dev. The task count should be about 24, as on `cs-micro--build-breaks`.

## Not included on purpose

No change to the C# source or the tests. No other trait.
