"use client";

import { useEffect, useState } from "react";

/**
 * Hydrates state safely after mount from localStorage to avoid SSR mismatches,
 * and persists subsequent updates back to localStorage.
 */
export function usePersistentState<T>(
  storageKey: string,
  defaultValue: T
): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [value, setValue] = useState<T>(defaultValue);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved !== null) {
        setValue(JSON.parse(saved) as T);
      }
    } catch {
      // Ignore malformed storage entries and retain defaults.
    } finally {
      setHydrated(true);
    }
  }, [storageKey]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(value));
    } catch {
      // Ignore storage quota or private-mode restrictions.
    }
  }, [storageKey, value, hydrated]);

  return [value, setValue];
}
