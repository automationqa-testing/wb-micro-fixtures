from pymicro.textops import slugify, word_count


def test_slugify_joins_words_with_hyphens():
    assert slugify("Hello, World!") == "hello-world"


def test_word_count_counts_words():
    assert word_count("one two  three") == 3
