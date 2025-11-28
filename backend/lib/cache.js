// Simple wrapper around lru-cache with TTL
const LRU = require('lru-cache');

function createCache({ max = 100, ttl = 24 * 60 * 60 * 1000 } = {}) {
  const cache = new LRU({ max, ttl });

  return {
    get(key) {
      return cache.get(key);
    },
    set(key, value) {
      cache.set(key, value);
    },
    has(key) {
      return cache.has(key);
    },
    del(key) {
      cache.delete(key);
    },
    keys() {
      return cache.keys();
    }
  };
}

module.exports = { createCache };
