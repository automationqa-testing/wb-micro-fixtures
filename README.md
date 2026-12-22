# c-micro, branch `c-micro--configure-fails`

c-micro (C11 library, CMake, one CTest test) whose CMake configure stops on purpose, for TDL-178.

- Planted: one line in `CMakeLists.txt`, right after `project(...)`:
  `message(FATAL_ERROR "WB_MARKER_TDL178: this fixture stops CMake configure on purpose")`
- Effect: `cmake -S . -B build` exits 1 with `CMake Error at CMakeLists.txt:5 (message): WB_MARKER_TDL178 ...`. Every tool that needs the CMake build fails.
- The marker text must appear only in the worker log, never in a task's failure reason (the platform's reason is the fixed `cmake_configure_failed`).

## Run it locally (needs CMake 3.16+, Ninja or Make, a C compiler)

```sh
cmake -S . -B build -G Ninja -DBUILD_TESTING=ON   # expected: exit 1, "CMake Error ... WB_MARKER_TDL178"
```
Measured 22 Dec 2026 with CMake + Ninja + gcc on Linux: exit 1 with that text, no compile_commands.json. Remove the planted line and the base tests pass (1 test).
