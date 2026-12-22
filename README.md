# java-maven-micro--one-commit

Trait branch of `java-maven-micro`: the SAME files (pom, 3 classes, 9 JUnit 5 tests), but the branch has exactly ONE commit.
Nothing else changes.

## Used by
- TDL-240 (Java run with no Coverage Delta change data): on the first scan of a branch, Java coverage_delta falls back to
  the parent commit (`HEAD^`). With one commit there is no parent, so the run has no baseline. coverage_delta still reads
  jacoco.xml, but has no changed-line counters, and the scoring fan-out must leave Change Impact Analysis out (N/A),
  not 0.00 FAIL.

## Planted item
The history: a single commit holding every file. Push it as one commit (do NOT use java-make-history.py for this branch).

## Run locally
    mvn -B test        # 9 tests, 0 failures
    git rev-parse HEAD^   # must FAIL (no parent commit)

## Not included on purpose
No second commit, no Gradle, no parent POM, no other change from java-maven-micro.
