namespace MicroShop;

/// <summary>
/// PLANTED for TDL-210: loop shapes the performance rules must find. Do not fix them; the retest needs them.
/// </summary>
public static class Perf
{
    // PLANTED PERF-1: a file read inside a foreach loop (expected rule: cs-file-io-in-loop).
    public static List<string> LoadAll(IEnumerable<string> paths)
    {
        var result = new List<string>();
        foreach (var path in paths)
        {
            result.Add(File.ReadAllText(path));
        }

        return result;
    }

    // PLANTED PERF-6: three nested for loops with the counter declared in the loop, List.Add inside
    // (expected rules: cs-triple-for and cs-list-add-nested-loop).
    public static List<int> Triples(int n)
    {
        var result = new List<int>();
        for (int i = 0; i < n; i++)
        {
            for (int j = 0; j < n; j++)
            {
                for (int k = 0; k < n; k++)
                {
                    result.Add(i * j * k);
                }
            }
        }

        return result;
    }

    // PLANTED mixed nesting: foreach inside for, List.Add inside (expected rule: cs-list-add-nested-loop).
    public static List<string> Pairs(string[] left, string[] right)
    {
        var result = new List<string>();
        for (int i = 0; i < left.Length; i++)
        {
            foreach (var r in right)
            {
                result.Add(left[i] + r);
            }
        }

        return result;
    }
}
