import { useEffect, useState } from "react";

/**
 * Returns a copy of `value` that only updates after `delay` ms have elapsed
 * without it changing. Use it to debounce expensive work driven by a
 * fast-changing input — e.g. filtering a large list as the user types.
 */
export const useDebouncedValue = <T>(value: T, delay = 250): T => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);

  return debounced;
};
