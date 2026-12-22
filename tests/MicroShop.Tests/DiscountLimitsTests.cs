using MicroShop;

namespace MicroShop.Tests;

public class DiscountLimitsTests
{
    [Fact]
    public void Capped_AboveMax_UsesMax()
    {
        Assert.Equal(50m, DiscountLimits.Capped(80m).Percent);
    }
}
