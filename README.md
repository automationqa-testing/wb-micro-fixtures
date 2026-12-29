# c-micro
##bhrathakoli

Branch `c-micro` of `automationqa-testing/wb-micro-fixtures`.

## What it is for

Base C fixture: a tiny C11 library (ring buffer + checksums) built with CMake, one CTest test executable. No embedded target: no `-mcpu=`/`-mmcu=` flag, no cross toolchain, no linker script, no IDE project file.

## Tickets

TDL-192 (the library with no embedded target), TDL-193 (the supported-only control).

## Run the tests locally (needs CMake 3.16+ and a C compiler)

```
cmake -S . -B build -DBUILD_TESTING=ON
cmake --build build
ctest --test-dir build --output-on-failure
```

Expected: 1 test (`test_cmicro`: 10 CHECK lines, 17 checks at run time) passes in under a second. Measured on 22 Dec 2026 with gcc 13.3 and CMake on Linux.
