# c-micro--embedded-target

Branch `c-micro--embedded-target` of `automationqa-testing/wb-micro-fixtures`.

## What it is for

Trait of c-micro. Planted: `cmake/arm-none-eabi.cmake`, a CMake toolchain file for a Cortex-M4 (`-mcpu=cortex-m4 -mthumb -mfpu=fpv4-sp-d16 -mfloat-abi=hard`, `CMAKE_SYSTEM_NAME Generic`). The default host build does not use it, so the tests still build and run with the host compiler. Everything else is identical to c-micro.

## Tickets

TDL-192 (the project WITH an embedded target).

## Run the tests locally (needs CMake 3.16+ and a C compiler)

```
cmake -S . -B build -DBUILD_TESTING=ON
cmake --build build
ctest --test-dir build --output-on-failure
```

Expected: 1 test (`test_cmicro`: 10 CHECK lines, 17 checks at run time) passes in under a second. Measured on 22 Dec 2026 with gcc 13.3 and CMake on Linux.
