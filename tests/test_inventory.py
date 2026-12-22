import pytest

from pymicro.inventory import Inventory


def test_add_and_total():
    inv = Inventory()
    inv.add("apple", 3)
    inv.add("pear")
    assert inv.total() == 4


def test_remove_reduces_total():
    inv = Inventory()
    inv.add("apple", 3)
    inv.remove("apple", 2)
    assert inv.total() == 1


def test_remove_more_than_held_raises():
    inv = Inventory()
    inv.add("apple", 1)
    with pytest.raises(KeyError):
        inv.remove("apple", 2)
