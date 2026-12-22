namespace MicroShop;

/// <summary>A percentage discount between 0 and 100.</summary>
public sealed class Discount
{
    public Discount(decimal percent)
    {
        if (percent < 0m || percent > 100m)
        {
            throw new ArgumentOutOfRangeException(nameof(percent), "Discount must be between 0 and 100.");
        }

        Percent = percent;
    }

    public decimal Percent { get; }

    public decimal ApplyTo(decimal amount) => Math.Round(amount * (100m - Percent) / 100m, 2);
}

public static class DiscountLimits
{
    public const decimal MaxPercent = 50m;

    public static Discount Capped(decimal percent) => new(Math.Min(percent, MaxPercent));
}
