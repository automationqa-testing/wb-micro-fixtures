# cs-micro--scs-only-finding

Branch `cs-micro--scs-only-finding` of `automationqa-testing/wb-micro-fixtures`.

## What it is for

Trait of cs-micro. Planted: `src/MicroShop/LegacyGateway.cs` with two weaknesses that security-code-scan is expected to report and the platform's semgrep C# rules do not: a hard-coded password passed to `new NetworkCredential("svc-shop", "Winter2026!")` (SCS0015, CWE-259; line 12) and `Random.Shared.Next(...)` (SCS0005, CWE-338; line 15). The password is a made-up test value, not a real secret.

## Tickets

TDL-299 (a finding reported only by security-code-scan), TDL-298 (C# SAST takes the worse of the two scanners).

## Run the tests locally (needs the .NET 8 SDK)

```
dotnet test MicroShop.sln
```

Expected: 7 tests pass (6 test methods, one with 2 cases) in a few seconds.
**Not built here:** this fixture was written on a machine without .NET. The C# files were parse-checked with semgrep 1.95.0 only; `dotnet build` and `dotnet test` were not run. Run them once before you push.

Measured here: semgrep 1.95.0 with the platform's `semgrep-ruleset.yml` (C#) gives 0 results on this branch. Not checked here: that security-code-scan 5.6.7 reports SCS0015 and SCS0005 (no .NET on this machine).
