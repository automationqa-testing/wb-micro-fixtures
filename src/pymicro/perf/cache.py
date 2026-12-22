"""A small least-recently-used cache: the performance-critical module of this fixture (TDL-91).

The folder name ``perf`` is what marks this file as performance critical for the scanner.
"""

from collections import OrderedDict


class LruCache:
    """Keep at most ``capacity`` entries; the least recently used entry leaves first."""

    def __init__(self, capacity=128):
        if capacity <= 0:
            raise ValueError("capacity must be positive")
        self._capacity = capacity
        self._data = OrderedDict()
        self._hits = 0
        self._misses = 0

    @property
    def capacity(self):
        """Largest number of entries the cache holds."""
        return self._capacity

    def __len__(self):
        return len(self._data)

    def __contains__(self, key):
        return key in self._data

    def get(self, key, default=None):
        """Return the cached value and mark it as recently used."""
        if key in self._data:
            self._data.move_to_end(key)
            self._hits += 1
            return self._data[key]
        self._misses += 1
        return default

    def put(self, key, value):
        """Store a value; drop the oldest entry when the cache is full."""
        if key in self._data:
            self._data.move_to_end(key)
        self._data[key] = value
        while len(self._data) > self._capacity:
            self._data.popitem(last=False)

    def pop(self, key, default=None):
        """Remove a key and return its value."""
        return self._data.pop(key, default)

    def clear(self):
        """Remove every entry and reset the counters."""
        self._data.clear()
        self._hits = 0
        self._misses = 0

    def keys(self):
        """Keys from least to most recently used."""
        return list(self._data.keys())

    def hit_ratio(self):
        """Share of lookups that found their key, 0.0 when nothing was looked up."""
        lookups = self._hits + self._misses
        if lookups == 0:
            return 0.0
        return self._hits / lookups

    def stats(self):
        """Counters as a plain dictionary."""
        return {
            "size": len(self._data),
            "capacity": self._capacity,
            "hits": self._hits,
            "misses": self._misses,
        }


def memoize(cache):
    """Decorator: cache a one-argument function's results in ``cache``."""

    def wrap(func):
        def inner(arg):
            found = cache.get(arg, _MISSING)
            if found is not _MISSING:
                return found
            value = func(arg)
            cache.put(arg, value)
            return value

        inner.__name__ = func.__name__
        inner.__doc__ = func.__doc__
        return inner

    return wrap


_MISSING = object()

__all__ = ["LruCache", "memoize"]
