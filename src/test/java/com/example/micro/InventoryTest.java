package com.example.micro;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;

class InventoryTest {

    @Test
    void addsAndCounts() {
        Inventory inv = new Inventory();
        inv.add("apple", 3);
        inv.add("apple", 2);
        inv.add("pear", 1);
        assertEquals(5, inv.count("apple"));
        assertEquals(6, inv.total());
    }

    @Test
    void removesOnlyWhatExists() {
        Inventory inv = new Inventory();
        inv.add("apple", 2);
        assertTrue(inv.remove("apple", 2));
        assertEquals(0, inv.count("apple"));
        assertFalse(inv.remove("apple", 1));
    }

    @Test
    void rejectsNonPositiveQuantity() {
        assertThrows(IllegalArgumentException.class, () -> new Inventory().add("apple", 0));
    }
}
