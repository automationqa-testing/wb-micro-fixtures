# java-maven-micro--tests-skipped

Trait branch of `java-maven-micro`: the same project and test sources as the base branch, but Maven is configured not to run
tests (`<skipTests>true</skipTests>` in `pom.xml`).

## Used by
- TDL-211

## Planted item
Test sources exist under `src/test`, but Maven is told not to run them, so JaCoCo has no execution data and writes no
`jacoco.xml` while Maven exits 0.

## Git history (the push script must recreate it: 3 commits on the branch)
1. Commit 1 "Commit 1: base fixture": every file, but `Calculator.java` WITHOUT the `percent` method (and its javadoc line and
   the blank line before it), and `CalculatorTest.java` WITHOUT the `percentOfWhole` test (and the blank line before it).
2. Commit 2 "Commit 2: Calculator.percent() with a test": adds back exactly those two blocks (8 + 6 lines).
3. Commit 3 "Commit 3: skip the tests (TDL-211 trait)": adds `<skipTests>true</skipTests>` to `pom.xml` and updates this README.

Why: TDL-211 needs a repo where tests exist but do not run, distinct from `java-maven-micro--no-tests` (no test sources).

## Run locally
    mvn -B test
                       # BUILD SUCCESS, exit 0; surefire logs "Tests are skipped."
    mvn -B org.jacoco:jacoco-maven-plugin:0.8.12:prepare-agent test org.jacoco:jacoco-maven-plugin:0.8.12:report
                       # BUILD SUCCESS, exit 0; "Tests are skipped."; jacoco logs
                       # "Skipping JaCoCo execution due to missing execution data file.";
                       # NO target/site/jacoco/jacoco.xml

(Measured on 24 Dec 2026 with Maven 3.9.10 and JDK 21 on Windows.)

## Not included on purpose
No removal of `src/test`, no Gradle, no multi-module build, no other change from `java-maven-micro` beyond `skipTests`.