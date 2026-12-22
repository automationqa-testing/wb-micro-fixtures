"""pymicro: a tiny package used as a whitebox scanner test fixture."""

from pymicro.mathops import clamp, mean
from pymicro.textops import slugify, word_count

__all__ = ["clamp", "mean", "slugify", "word_count"]
