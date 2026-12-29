import { useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, initial: T) {
  // The function form reads localStorage once, not on every render
  const [value, setValue] = useState<T>(() => {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : initial;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}
