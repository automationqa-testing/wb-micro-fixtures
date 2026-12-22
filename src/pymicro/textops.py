"""Small text helpers."""

import re

_NON_WORD = re.compile(r"[^a-z0-9]+")


def slugify(text):
    """Lower-case text and join its words with hyphens."""
    return _NON_WORD.sub("-", text.lower()).strip("-")


def word_count(text):
    """Count the whitespace-separated words in text."""
    return len(text.split())
