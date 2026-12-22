cmake_minimum_required(VERSION 3.16)
project(cmicro VERSION 1.0.0 LANGUAGES C)

# TDL-178 trait: configure stops here on purpose. The marker must reach the worker log only, never the task's failure reason.
message(FATAL_ERROR "WB_MARKER_TDL178: this fixture stops CMake configure on purpose")

set(CMAKE_C_STANDARD 11)
set(CMAKE_C_STANDARD_REQUIRED ON)

add_library(cmicro
    src/ringbuf.c
    src/checksum.c
)
target_include_directories(cmicro PUBLIC ${CMAKE_CURRENT_SOURCE_DIR}/include)

include(CTest)
if(BUILD_TESTING)
    add_executable(test_cmicro tests/test_cmicro.c)
    target_link_libraries(test_cmicro PRIVATE cmicro)
    add_test(NAME test_cmicro COMMAND test_cmicro)
endif()
