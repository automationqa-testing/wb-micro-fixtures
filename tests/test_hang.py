"""PLANTED for TDL-196: this test never returns, so every tool that runs the tests reaches its deadline."""
import time


def test_this_test_never_returns():
    time.sleep(86400)