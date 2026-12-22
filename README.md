# c-micro--unanalysed-go

Branch `c-micro--unanalysed-go` of `automationqa-testing/wb-micro-fixtures`.

## What it is for

Trait of c-micro. Planted: `tools/xorsum/main.go`, one Go source file (no go.mod). Go is a language the platform does not analyse on dev. Everything else is identical to c-micro.

## Tickets

TDL-193 (source in a language the platform cannot analyse).

## Run the tests locally (needs CMake 3.16+ and a C compiler)

```
cmake -S . -B build -DBUILD_TESTING=ON
cmake --build build
ctest --test-dir build --output-on-failure
```

Expected: 1 test (`test_cmicro`: 10 CHECK lines, 17 checks at run time) passes in under a second. Measured on 22 Dec 2026 with gcc 13.3 and CMake on Linux.

The Go file is not built by CMake. (`go run ./tools/xorsum abc` prints 96 if you have Go; not needed.)
