# stryker-root-mini

Tiny test repo for **TDL-414** (Stryker.NET takes the whole solution when started from the repo root).

- `Mini.sln` at the root holds 4 projects: `Calc` (code to mutate), `Calc.Tests` (the one test project), `Other.A`, `Other.B`.
- `Calc.Tests` imports `$(SolutionDir)TestTargetFramework.props` from the repo root. This mirrors the shared build file in Lucene.Net that Stryker must find.
- Everything targets `net8.0`, so TDL-413 (.NET 10/11 SDK) does not interfere.

## Test (QA card, TDL-414)
Scan branch `main` after 28 Dec 2026 02:05 IST, open the `stryker-net` task log.
- PASS: log shows one project (`Calc`) mutated, not the whole solution; mutants are made and tested.
- FAIL: Stryker loads the whole solution and ends before the first mutant.
- BLOCKED: time or memory limit, or download error (write the reason).

## To be confirmed
- Not built or run by its author (no .NET SDK available). Build once first.
- Only 4 projects, so the old behaviour may not fail before the first mutant; check the log line instead.
- The official proof for the ticket stays `prajithtestable/lucenenet-testable-r3`, `master`.
