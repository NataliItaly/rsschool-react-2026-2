import { useState, useEffect } from 'react';

export function useLocalStorageState<T>(key: string, defaultValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const item = localStorage.getItem(key);
      return item === null ? defaultValue : (JSON.parse(item) as T);
    } catch (error) {
      console.error(`Error reading "${key}" from localStorage:`, error);
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error saving "${key}" to localStorage:`, error);
    }
  }, [key, value]);

  return [value, setValue] as const;
}
