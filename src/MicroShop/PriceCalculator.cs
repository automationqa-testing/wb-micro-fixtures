namespace MicroShop;

/// <summary>Works out the amount to pay for a cart: subtotal, optional discount, then tax.</summary>
public static class PriceCalculator
{
    public static decimal Total(Cart cart, decimal taxRatePercent, Discount? discount = null)
    {
        ArgumentNullException.ThrowIfNull(cart);
        if (taxRatePercent < 0m)
        {
            throw new ArgumentOutOfRangeException(nameof(taxRatePercent), "Tax rate cannot be negative.");
        }

        var amount = cart.Subtotal();
        if (discount is not null)
        {
            amount = discount.ApplyTo(amount);
        }

        return Math.Round(amount * (100m + taxRatePercent) / 100m, 2, MidpointRounding.AwayFromZero);
    }
}
