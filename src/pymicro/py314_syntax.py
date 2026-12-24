"""Python 3.14-only syntax (TDL-350 fixture). Not imported by the package or the tests."""

def greet(name):
    # PEP 750 template string, new in Python 3.14: a syntax error on 3.12 and 3.13
    return t"Hello {name}"


def parse(value):
    # PEP 758: except without parentheses, new in Python 3.14
    try:
        return int(value)
    except ValueError, TypeError:
        return None
