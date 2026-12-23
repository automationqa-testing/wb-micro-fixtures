# cs-micro--net10

Branch `cs-micro--net10` of `automationqa-testing/wb-micro-fixtures`.

## What it is for

.NET 10 copy of `cs-micro` for TDL-307: `dotnet-sca` declares a parser maximum of 8, so on this branch it must be left out with the "above the declared parser maximum" message. `cs-micro` (.NET 8) is the control where `dotnet-sca` must still run.

Same code as `cs-micro` (commit `122063a3ff`). Changes only:

- `global.json`: sdk `10.0.100`, rollForward `latestFeature`
- `<TargetFramework>net10.0</TargetFramework>` in both csproj files
- Test packages bumped: Microsoft.NET.Test.Sdk 17.14.1, xunit.runner.visualstudio 3.1.4, coverlet.collector 6.0.4

## Run the tests locally (needs the .NET 10 SDK)

```
dotnet test MicroShop.sln
```

Expected: 7 tests pass. Verified with SDK 10.0.405 before push.
