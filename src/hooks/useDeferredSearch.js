import { useState, useDeferredValue, useMemo } from "react";

export function useDeferredSearch(items, selector) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const results = useMemo(() => {
    const q = deferredQuery.toLowerCase();
    if (!q) {
        return items;
    }
    return items.filter((item) => selector(item).toLowerCase().includes(q));
  }, [items, deferredQuery, selector]);

  const isPending = query !== deferredQuery;

  return { query, setQuery, results, isPending };
}
