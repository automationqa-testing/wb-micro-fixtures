import pytest

from pymicro.mathops import clamp, mean


def test_mean_of_three_values():
    assert mean([1, 2, 3]) == 2


def test_mean_of_empty_list_raises():
    with pytest.raises(ValueError):
        mean([])


def test_clamp_limits_both_ends():
    assert clamp(-5, 0, 10) == 0
    assert clamp(50, 0, 10) == 10
    assert clamp(5, 0, 10) == 5
