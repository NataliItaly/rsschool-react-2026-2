import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useLocalStorageState } from './useLocalStorageState';

describe('useLocalStorageState', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns defaultValue when the key does not exist', () => {
    const { result } = renderHook(() => useLocalStorageState('city', 'London'));

    expect(result.current[0]).toBe('London');
  });

  it('reads and parses the existing value from localStorage', () => {
    localStorage.setItem('city', JSON.stringify('Rome'));

    const { result } = renderHook(() => useLocalStorageState('city', 'London'));

    expect(result.current[0]).toBe('Rome');
  });

  it('saves the updated value to localStorage', () => {
    const { result } = renderHook(() => useLocalStorageState('city', 'London'));

    act(() => {
      result.current[1]('Rome');
    });

    expect(localStorage.getItem('city')).toBe(JSON.stringify('Rome'));
  });

  it('serializes objects before saving them', () => {
    const defaultValue = { name: 'Rome', latitude: 41.9 };

    const { result } = renderHook(() => useLocalStorageState('city', defaultValue));

    act(() => {
      result.current[1]({ name: 'Paris', latitude: 48.8 });
    });

    expect(JSON.parse(localStorage.getItem('city')!)).toEqual({
      name: 'Paris',
      latitude: 48.8,
    });
  });

  it('returns defaultValue when stored JSON is invalid', () => {
    localStorage.setItem('city', '{invalid json');

    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    const { result } = renderHook(() => useLocalStorageState('city', 'London'));

    expect(result.current[0]).toBe('London');
    expect(consoleError).toHaveBeenCalled();
  });

  it('returns defaultValue when reading from localStorage fails', () => {
    const error = new Error('Storage access denied');

    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw error;
    });

    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    const { result } = renderHook(() => useLocalStorageState('city', 'London'));

    expect(result.current[0]).toBe('London');
    expect(consoleError).toHaveBeenCalledWith('Error reading "city" from localStorage:', error);
  });

  it('handles errors when saving to localStorage', () => {
    const error = new Error('Storage quota exceeded');

    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw error;
    });

    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    const { result } = renderHook(() => useLocalStorageState('city', 'London'));

    expect(consoleError).toHaveBeenCalledWith('Error saving "city" to localStorage:', error);

    act(() => {
      result.current[1]('Rome');
    });

    expect(result.current[0]).toBe('Rome');
    expect(consoleError).toHaveBeenCalledTimes(2);
  });

  it('saves the value when the key changes', () => {
    const { rerender } = renderHook(
      ({ storageKey }) => useLocalStorageState(storageKey, 'London'),
      { initialProps: { storageKey: 'city' } },
    );

    rerender({ storageKey: 'favoriteCity' });

    expect(localStorage.getItem('favoriteCity')).toBe(JSON.stringify('London'));
  });
});
