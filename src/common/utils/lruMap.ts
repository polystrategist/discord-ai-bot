export const createLruMap = <K, V>(maxEntries: number) => {
  const store = new Map<K, V>();

  const evictOldest = () => {
    while (store.size > maxEntries) {
      const oldestKey = store.keys().next().value;

      if (oldestKey === undefined) {
        break;
      }

      store.delete(oldestKey);
    }
  };

  return {
    delete: (key: K) => {
      store.delete(key);
    },
    get: (key: K) => store.get(key),
    set: (key: K, value: V) => {
      if (store.has(key)) {
        store.delete(key);
      }

      store.set(key, value);
      evictOldest();
    },
    size: () => store.size,
  };
};
