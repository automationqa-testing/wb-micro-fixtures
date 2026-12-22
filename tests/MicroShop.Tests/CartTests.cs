using MicroShop;

namespace MicroShop.Tests;

public class CartTests
{
    [Fact]
    public void Add_SameItemTwice_AddsQuantities()
    {
        var cart = new Cart();
        cart.Add("pen", 1.50m, 2);
        cart.Add("pen", 1.50m, 3);

        Assert.Equal(1, cart.LineCount);
        Assert.Equal(7.50m, cart.Subtotal());
    }

    [Fact]
    public void Add_ZeroQuantity_Throws()
    {
        var cart = new Cart();
        Assert.Throws<ArgumentOutOfRangeException>(() => cart.Add("pen", 1m, 0));
    }

    [Fact]
    public void Remove_UnknownItem_ReturnsFalse()
    {
        var cart = new Cart();
        Assert.False(cart.Remove("missing"));
    }
}
