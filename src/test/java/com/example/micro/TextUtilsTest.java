package com.example.micro;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;

class TextUtilsTest {

    @Test
    void capitalizesEachWord() {
        assertEquals("Hello Big World", TextUtils.capitalizeWords("  hello BIG world "));
        assertEquals("", TextUtils.capitalizeWords("   "));
    }

    @Test
    void detectsPalindromes() {
        assertTrue(TextUtils.isPalindrome("Never odd or even"));
        assertFalse(TextUtils.isPalindrome("Testable"));
        assertFalse(TextUtils.isPalindrome(null));
    }
}
