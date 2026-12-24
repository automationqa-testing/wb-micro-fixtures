# cs-micro--slnx

Trait branch of `cs-micro`: the same .NET 8 project, but the solution is `MicroShop.slnx` (the XML solution format) and
there is no `MicroShop.sln`. Nothing else changes; `global.json` still selects SDK 8.0.

## Used by
- TDL-143: a repository whose only solution is a `.slnx`. The C# tools must take the `.slnx` as the solution, never the
  first project file they find, and a build that cannot run must fail with its reason, never be reported as a success.

## Planted item
`MicroShop.slnx` in the root, listing the same two projects as the old `MicroShop.sln`. No `.sln` file anywhere.

SDK 8.0 cannot read a `.slnx` (support starts with SDK 9.0.200). So with this branch's `global.json` (8.0.100) the
expected platform result today is a **failed** C# build task whose reason starts with `slnx_not_readable`. A real build
from the `.slnx` needs a runtime with SDK 9.0.200 or newer.

## Git history
1 commit, as `cs-micro`.

## Run locally
    dotnet test MicroShop.slnx
        # SDK 9.0.200 or newer, with global.json changed to that SDK: expected 7 tests pass
        # SDK 8.0: expected error MSB4068 (the solution file is not read)

**Not run here:** this branch was written on a machine without .NET. `MicroShop.slnx` was checked only as well-formed XML
with the two project paths that exist in the tree. `dotnet build` and `dotnet test` were not run.

## Not included on purpose
No `.sln`, no central package management, no lock files, no other change from cs-micro.

## Prompt this branch was created from
    In the repository automationqa-testing/wb-micro-fixtures create the branch cs-micro--slnx from the branch cs-micro
    (commit 122063a, .NET 8). Replace MicroShop.sln with MicroShop.slnx (the XML solution format) that lists the same
    two projects, src/MicroShop/MicroShop.csproj and tests/MicroShop.Tests/MicroShop.Tests.csproj. Keep global.json
    (SDK 8.0.100) and every other file unchanged.
    Rewrite README.md in the trait-branch format: Used by (TDL-143, the only solution is a .slnx), Planted item
    (MicroShop.slnx, no .sln), Run locally (`dotnet test MicroShop.slnx` with the real output, or "not run here").
    Add the branch to the table in the README of main. Push only this branch. Do not touch other branches.
