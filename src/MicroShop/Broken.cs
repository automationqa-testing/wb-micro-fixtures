namespace MicroShop;

/// <summary>
/// PLANTED for TDL-298: this file does not compile (error CS0103, the name does not exist), so every C# tool
/// that builds the solution - security-code-scan among them - cannot run. semgrep reads the source and still runs.
/// Do not fix it; the retest needs it.
/// </summary>
public static class Broken
{
    public static int Value() => HelperThatDoesNotExist.Compute();
}
