package com.example.micro;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import org.junit.jupiter.api.Test;

class CalculatorTest {

    private final Calculator calc = new Calculator();

    @Test
    void addAndSubtract() {
        assertEquals(5, calc.add(2, 3));
        assertEquals(-1, calc.subtract(2, 3));
    }

    @Test
    void multiplyAndDivide() {
        assertEquals(12, calc.multiply(3, 4));
        assertEquals(3, calc.divide(12, 4));
    }

    @Test
    void divideByZeroIsRejected() {
        assertThrows(IllegalArgumentException.class, () -> calc.divide(1, 0));
    }

    @Test
    void percentOfWhole() {
        assertEquals(25, calc.percent(1, 4));
        assertThrows(IllegalArgumentException.class, () -> calc.percent(1, 0));
    }
}
