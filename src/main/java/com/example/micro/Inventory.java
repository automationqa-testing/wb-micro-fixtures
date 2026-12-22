package com.example.micro;

import java.util.HashMap;
import java.util.Map;

/** Counts items by name. */
public class Inventory {

    private final Map<String, Integer> items = new HashMap<>();

    public void add(String name, int quantity) {
        if (quantity <= 0) {
            throw new IllegalArgumentException("quantity must be positive");
        }
        items.merge(name, quantity, Integer::sum);
    }

    public boolean remove(String name, int quantity) {
        int current = items.getOrDefault(name, 0);
        if (quantity <= 0 || current < quantity) {
            return false;
        }
        if (current == quantity) {
            items.remove(name);
        } else {
            items.put(name, current - quantity);
        }
        return true;
    }

    public int count(String name) {
        return items.getOrDefault(name, 0);
    }

    public int total() {
        int sum = 0;
        for (int quantity : items.values()) {
            sum += quantity;
        }
        return sum;
    }
}
