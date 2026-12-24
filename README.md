# java-maven-micro--java26

Branch `java-maven-micro--java26` of `automationqa-testing/wb-micro-fixtures`, cut from `java-maven-micro` (commit `06fe472908`).

**One trait:** `pom.xml` property `maven.compiler.release` is `26` instead of `17`. Nothing else changes. The code stays Java 17 style.

## Used by

TDL-351 (Java parser ranges). Java 26 is above every declared maximum (PMD 7.0.0: 22, PMD 7.17.0: 25, Checkstyle 10.12.0: 23).

## Expected on dev (v1.0.114 or later)

- PMD and Checkstyle: left out with `PARSER_COMPATIBILITY_MISMATCH`, not failed with a raw tool error.
- lizard, cpd: still planned (no range declared).
- The build is not expected to compile on JDK 21. Tasks that need a matching JDK may be left out for other reasons; that is not a failure of TDL-351.

Control: branch `java-maven-micro` (Java 17), where PMD and Checkstyle must run.
