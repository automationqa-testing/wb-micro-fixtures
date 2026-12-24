using MicroShop;

namespace MicroShop.Tests;

public class PriceCalculatorTests
{
    [Fact]
    public void Total_AddsTax()
    {
        var cart = new Cart();
        cart.Add("book", 10m);

        Assert.Equal(11.00m, PriceCalculator.Total(cart, 10m));
    }

    [Fact]
    public void Total_AppliesDiscountBeforeTax()
    {
        var cart = new Cart();
        cart.Add("book", 20m);

        Assert.Equal(19.80m, PriceCalculator.Total(cart, 10m, new Discount(10m)));
    }

    [Theory]
    [InlineData(-1)]
    [InlineData(101)]
    public void Discount_OutOfRange_Throws(int percent)
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => new Discount(percent));
    }
}
