from pymicro.perf.cache import LruCache, memoize


def test_least_recently_used_entry_leaves_first():
    cache = LruCache(capacity=2)
    cache.put("a", 1)
    cache.put("b", 2)
    cache.get("a")
    cache.put("c", 3)
    assert cache.keys() == ["a", "c"]
    assert cache.hit_ratio() == 1.0


def test_memoize_calls_the_function_once_per_argument():
    calls = []

    @memoize(LruCache(capacity=4))
    def square(x):
        calls.append(x)
        return x * x

    assert square(3) == 9
    assert square(3) == 9
    assert calls == [3]
