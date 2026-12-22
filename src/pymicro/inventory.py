"""A minimal in-memory stock list."""


class Inventory:
    """Track item quantities by name."""

    def __init__(self):
        self._items = {}

    def add(self, name, quantity=1):
        """Add quantity of an item."""
        if quantity <= 0:
            raise ValueError("quantity must be positive")
        self._items[name] = self._items.get(name, 0) + quantity

    def remove(self, name, quantity=1):
        """Remove quantity of an item; fail if there is not enough."""
        if self._items.get(name, 0) < quantity:
            raise KeyError(name)
        self._items[name] -= quantity
        if self._items[name] == 0:
            del self._items[name]

    def total(self):
        """Total number of units held."""
        return sum(self._items.values())
