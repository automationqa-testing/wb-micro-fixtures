package com.example.micro;

/** Small integer arithmetic. */
public class Calculator {

    public int add(int a, int b) {
        return a + b;
    }

    public int subtract(int a, int b) {
        return a - b;
    }

    public int multiply(int a, int b) {
        return a * b;
    }

    public int divide(int a, int b) {
        if (b == 0) {
            throw new IllegalArgumentException("division by zero");
        }
        return a / b;
    }

    /** Whole-number percent of part in whole, rounded down. */
    public int percent(int part, int whole) {
        if (whole <= 0) {
            throw new IllegalArgumentException("whole must be positive");
        }
        return part * 100 / whole;
    }
}
