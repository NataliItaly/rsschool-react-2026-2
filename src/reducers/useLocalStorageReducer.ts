import { useReducer, useEffect, type Reducer } from 'react';

export function useLocalStorageReducer<S, A>(key: string, reducer: Reducer<S, A>, initialState: S) {
  const [state, dispatch] = useReducer(reducer, initialState, (init) => {
    try {
      const item = localStorage.getItem(key);
      return item === null ? init : (JSON.parse(item) as S);
    } catch (error) {
      console.error(`Error reading "${key}" from localStorage:`, error);
      return init;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch (error) {
      console.error(`Error saving "${key}" to localStorage:`, error);
    }
  }, [key, state]);

  return [state, dispatch] as const;
}
