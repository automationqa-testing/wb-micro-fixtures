# java-maven-micro--no-tests

Trait branch of `java-maven-micro`: the same project with the whole `src/test` folder removed. Nothing else changes
(the pom still declares JUnit; with no test sources Maven runs no tests).

## Used by
- TDL-164: Java coverage_delta must end "not applicable / not measured" with reason `no_jacoco_report` when the build writes
  no JaCoCo report.

## Planted item
No test sources at all, so JaCoCo has no execution data and writes no `jacoco.xml` (Maven still exits 0).

## Git history (the push script must recreate it: 2 commits on the branch)
1. Commit 1 "Commit 1: base fixture": every file, but `Calculator.java` WITHOUT the `percent` method (its javadoc line and
   the blank line before it).
2. Commit 2 "Commit 2: Calculator.percent()": adds that block back (8 lines).

Why: TDL-164 asks for a scan where a baseline commit is available (`skip_reason` empty). On a branch's first scan Java
coverage_delta uses the parent commit as the baseline, so two commits are needed.

## Run locally
    mvn -B test        # BUILD SUCCESS, "No tests to run"
    mvn -B org.jacoco:jacoco-maven-plugin:0.8.12:prepare-agent test org.jacoco:jacoco-maven-plugin:0.8.12:report
                       # exit 0, and NO target/site/jacoco/jacoco.xml

## Not included on purpose
No `src/test`, no Gradle, no parent POM, no other change from java-maven-micro.
