# java-maven-micro--checkstyle-fails

Trait branch of `java-maven-micro` in `automationqa-testing/wb-micro-fixtures`. Java 17, Maven, 9 tests.

## Used by

TDL-345 (backup tools): the main Java tool `checkstyle` must fail, so the platform starts its backup tool `pmd`.

## Planted items (two, so checkstyle fails however it is started)

1. `config/checkstyle/checkstyle.xml` + `maven-checkstyle-plugin` 3.6.0 in `pom.xml` pointing to it.
   The file names a check that does not exist (`Tdl345CheckThatDoesNotExist`), so checkstyle cannot load its
   configuration and stops before it writes a report. The plugin is not bound to a phase, so `mvn test` is not affected.
   The setting in `pom.xml` wins over a `-Dcheckstyle.config.location=...` given on the command line.
2. `src/main/java/com/example/micro/Unparsed.java`: a file the Java parser cannot read (`void f( { }`).
   `maven-compiler-plugin` excludes it, so javac does not compile it and the build stays green.
   checkstyle still reads every file under `src/main/java`, so it stops with "Exception was thrown while processing".
   This one also works if the platform replaces the repository's checkstyle configuration with its own.

Expected for the backup: `pmd` completes and counts the one file it could not parse (`pmd.unparsed_file_count = 1`,
as measured on `java-maven-micro--one-unparsed-file` for TDL-354).

## Run locally

```
mvn -B test                    # 9 tests, 0 failures (Unparsed.java is not compiled)
mvn -B checkstyle:checkstyle   # BUILD FAILURE: "cannot initialize module Tdl345CheckThatDoesNotExist", empty report
```

Measured on 29 Dec 2026, Maven 3.9.9:

| Command | JDK | checkstyle | Result |
| --- | --- | --- | --- |
| `mvn test` | 17 | - | exit 0, 9 tests, 0 failures |
| `mvn checkstyle:checkstyle` | 17 | 9.3 (bundled) | exit 1, report 0 bytes |
| `mvn checkstyle:checkstyle` | 21 | 14.4.0 | exit 1, report 0 bytes (also with `-Dcheckstyle.config.location=sun_checks.xml`) |
| item 2 only, `mvn checkstyle:checkstyle` | 21 | 14.4.0 | exit 1, "Exception was thrown while processing ... Unparsed.java" |
| item 2 only, checkstyle CLI `-c /sun_checks.xml` | 21 | 14.4.0 | exit 127, same exception |

## What to check after a scan (TDL-345)

1. `checkstyle` ends as **failed**.
2. One `pmd` task has "fallback of" set to the checkstyle task id.
3. No `Decimal`, `completion.fallback_evaluation_failed` or `FROZEN_RETRY_MISSING` in the run.

Not measured: a scan on dev, and the task count (`java-maven-micro` plans about 26 tasks).
Not checked: whether the platform's pom repairs (TDL-212) replace an existing checkstyle configuration; item 2 covers that case.

## Not included on purpose

No change to the three real classes or the tests. Java level stays 17, so pmd, jacoco, pitest and spotbugs are still planned.
