# cs-micro--nested-global-json

Trait branch of `cs-micro`: the same .NET 8 MicroShop solution, but there is no `global.json` at the repository root or
under `src/`. Only `tests/MicroShop.Tests/global.json` pins the SDK for that folder.

## Used by
- TDL-153: whitebox `stryker-net` on a repository whose `global.json` sits beside the test project, not at the root.
  PR #1514 removes an MSBuild hint during restore so restore no longer mixes SDKs; this branch is the micro fixture for
  that case.

## Planted item
`tests/MicroShop.Tests/global.json` selects SDK 9.0.100 with `rollForward: latestFeature`. The repository root has no
`global.json`, so `dotnet` there uses the newest installed SDK on the machine. With both .NET 8 and .NET 9 installed,
`dotnet --version` at the root and inside `tests/MicroShop.Tests` must report different versions.

## Git history
2 commits: the `cs-micro` base commit, then the trait commit that moves SDK selection into the test project folder only.

## Run locally

From the repository root (newest installed SDK):

```
dotnet --version
```

not run here

From `tests/MicroShop.Tests` (SDK 9.0.100 when 9.x is installed):

```
dotnet --version
```

not run here

From the repository root:

```
dotnet test MicroShop.sln
```

not run here

**Not run here:** no .NET SDK was available on the machine used to create this branch.

## Not included on purpose
No `global.json` at the repository root, none under `src/`, and no changes to any `.cs`, `.csproj`, or `.sln` file.