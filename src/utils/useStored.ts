import { useEffect, useState } from 'react';

/** State that survives closing the tab. Falls back to ordinary state where storage is blocked. */
export function useStored<T extends object>(name: string, initial: T) {
  const key = `axiom-maths:${name}`;
  const [value, setValue] = useState<T>(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(key) ?? 'null');
      return saved && typeof saved === 'object' ? (saved as T) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Private browsing or a full disk: progress lasts until the tab closes
    }
  }, [key, value]);
  return [value, setValue] as const;
}
