using System.Net;

namespace MicroShop;

/// <summary>
/// PLANTED for TDL-299: two weaknesses that security-code-scan reports and the platform's
/// semgrep C# rules do not. Do not fix them; the retest needs them.
/// </summary>
public static class LegacyGateway
{
    // SCS0015 (hardcoded password, CWE-259): the password is a literal passed straight to the constructor.
    public static NetworkCredential ServiceCredential() => new NetworkCredential("svc-shop", "Winter2026!");

    // SCS0005 (weak random number generator, CWE-338): System.Random through Random.Shared.
    public static int NextOrderToken() => Random.Shared.Next(100000, 999999);
}
