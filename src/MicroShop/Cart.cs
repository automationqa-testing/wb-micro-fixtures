namespace MicroShop;

/// <summary>A shopping cart that holds item names with a unit price and a quantity.</summary>
public sealed class Cart
{
    private readonly Dictionary<string, (decimal UnitPrice, int Quantity)> _lines = new();

    public int LineCount => _lines.Count;

    public void Add(string item, decimal unitPrice, int quantity = 1)
    {
        if (quantity <= 0)
        {
            throw new ArgumentOutOfRangeException(nameof(quantity), "Quantity must be positive.");
        }

        if (_lines.TryGetValue(item, out var line))
        {
            _lines[item] = (line.UnitPrice, line.Quantity + quantity);
        }
        else
        {
            _lines[item] = (unitPrice, quantity);
        }
    }

    public bool Remove(string item) => _lines.Remove(item);

    public void Clear() => _lines.Clear();

    public decimal Subtotal()
    {
        decimal total = 0m;
        foreach (var line in _lines.Values)
        {
            total += line.UnitPrice * line.Quantity;
        }

        return total;
    }
}
