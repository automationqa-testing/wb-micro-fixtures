# java-maven-micro--own-jacoco

Trait branch of `java-maven-micro`: the same Java 17 project, but its own `pom.xml` switches JaCoCo on. Only `pom.xml`
and this README differ from `java-maven-micro`.

## Used by
- TDL-119: a repository that already runs JaCoCo in its own build must not get a second, different JaCoCo agent from the
  platform. With two agents of different versions the test JVM stops before the first test.

## Planted item
`org.jacoco:jacoco-maven-plugin` **0.8.11** in `<build><plugins>`, with two executions: `prepare-agent` (id
`own-prepare-agent`) and `report` in phase `test` (id `own-report`). So a plain `mvn test` already runs the 9 tests under
the repository's own agent and writes `target/site/jacoco/jacoco.xml`.

0.8.11 is chosen on purpose: it is not a version the platform ships (0.8.12 and 0.8.16 were on dev on 23 Dec 2026), so an
agent added from outside is always a different version and the fault shows.

## Git history (the push script must recreate it: 2 commits on the branch)
1. Commit 1 "Commit 1: base fixture": every file, but `Calculator.java` WITHOUT the `percent` method (and its javadoc line and
   the blank line before it), and `CalculatorTest.java` WITHOUT the `percentOfWhole` test (and the blank line before it).
2. Commit 2 "Commit 2: Calculator.percent() with a test": adds back exactly those two blocks (8 + 6 lines).

Why: the same as `java-maven-micro`. On the first scan of a branch, Java coverage_delta diffs against the parent commit.

## Run locally (real output, JDK 21, Maven, 24 Dec 2026)
    mvn -B test
        # argLine set to -javaagent:...org.jacoco.agent-0.8.11-runtime.jar=destfile=.../target/jacoco.exec
        # Tests run: 9, Failures: 0, Errors: 0, Skipped: 0      BUILD SUCCESS
        # writes target/site/jacoco/jacoco.xml (LINE 41 covered / 1 missed)

    # The fault this branch is for: a second agent of another version, added from outside.
    mvn -B org.jacoco:jacoco-maven-plugin:0.8.12:prepare-agent test org.jacoco:jacoco-maven-plugin:0.8.12:report
        # Tests run: 0 ... "The forked VM terminated without properly saying goodbye"   BUILD FAILURE, no jacoco.xml
        # the same with 0.8.16

    # With the repository's own version there is one effective agent and it works.
    mvn -B org.jacoco:jacoco-maven-plugin:0.8.11:prepare-agent test org.jacoco:jacoco-maven-plugin:0.8.11:report
        # Tests run: 9 ... BUILD SUCCESS, jacoco.xml written

Not run here: JDK 17 (the commands above ran on JDK 21 with `maven.compiler.release` 17), and a platform scan.

## Not included on purpose
No Gradle, no multi-module build, no Apache parent POM, no other change from java-maven-micro.

## Prompt this branch was created from
    In the repository automationqa-testing/wb-micro-fixtures create the branch java-maven-micro--own-jacoco from the
    branch java-maven-micro (commit 06fe472, Java 17). Change only pom.xml: add org.jacoco:jacoco-maven-plugin to
    <build><plugins> with two executions, prepare-agent (default phase) and report (phase test), so that `mvn test`
    already runs the tests under the repository's own JaCoCo agent and writes target/site/jacoco. Keep the 9 tests and
    their names. Do not change the Java version.
    Rewrite README.md in the trait-branch format: Used by (TDL-119, the repository runs JaCoCo in its own build),
    Planted item (jacoco-maven-plugin with prepare-agent and report in pom.xml), Run locally (`mvn -q test` with the
    real output and the path of the report, or "not run here").
    Add the branch to the table in the README of main. Push only this branch. Do not touch other branches.

Changed from the prompt as first posted on TDL-119: the plugin version is 0.8.11, not 0.8.12. With 0.8.12 the fault did not
show when the outside agent was also 0.8.12 (measured: 9 tests ran, BUILD SUCCESS).

TDL-283 retest: no code change.
