package com.example.micro;

import org.apache.commons.lang3.StringUtils;

/** Text helpers built on commons-lang3. */
public final class TextUtils {

    private TextUtils() {
    }

    public static String capitalizeWords(String text) {
        if (StringUtils.isBlank(text)) {
            return "";
        }
        String[] words = StringUtils.split(text.trim());
        StringBuilder out = new StringBuilder();
        for (String word : words) {
            if (out.length() > 0) {
                out.append(' ');
            }
            out.append(StringUtils.capitalize(word.toLowerCase()));
        }
        return out.toString();
    }

    public static boolean isPalindrome(String text) {
        if (text == null) {
            return false;
        }
        String letters = text.replaceAll("[^A-Za-z]", "").toLowerCase();
        return !letters.isEmpty() && letters.equals(StringUtils.reverse(letters));
    }
}
