import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useLocalStorageReducer } from './useLocalStorageReducer';

interface CounterAction {
  type: 'increment' | 'decrement';
}

function counterReducer(state: number, action: CounterAction): number {
  switch (action.type) {
    case 'increment':
      return state + 1;
    case 'decrement':
      return state - 1;
    default:
      return state;
  }
}

const initialState = 0;
const storageKey = 'test-counter';

beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

describe('useLocalStorageReducer', () => {
  it('uses initialState when localStorage is empty', () => {
    const { result } = renderHook(() =>
      useLocalStorageReducer(storageKey, counterReducer, initialState),
    );

    expect(result.current[0]).toBe(initialState);
    expect(localStorage.getItem(storageKey)).toBe('0');
  });

  it('restores state from localStorage', () => {
    localStorage.setItem(storageKey, JSON.stringify(5));

    const { result } = renderHook(() =>
      useLocalStorageReducer(storageKey, counterReducer, initialState),
    );

    expect(result.current[0]).toBe(5);
  });

  it('saves updated state to localStorage after dispatch', () => {
    const { result } = renderHook(() =>
      useLocalStorageReducer(storageKey, counterReducer, initialState),
    );

    act(() => {
      result.current[1]({ type: 'increment' });
    });

    expect(result.current[0]).toBe(1);
    expect(localStorage.getItem(storageKey)).toBe('1');
  });

  it('handles multiple dispatch actions', () => {
    const { result } = renderHook(() =>
      useLocalStorageReducer(storageKey, counterReducer, initialState),
    );

    act(() => {
      result.current[1]({ type: 'increment' });
      result.current[1]({ type: 'increment' });
      result.current[1]({ type: 'decrement' });
    });

    expect(result.current[0]).toBe(1);
    expect(localStorage.getItem(storageKey)).toBe('1');
  });

  it('serializes object state correctly', () => {
    interface UserState {
      name: string;
      count: number;
    }

    type UserAction = { type: 'increment' };

    const reducer = (state: UserState, action: UserAction): UserState => {
      switch (action.type) {
        case 'increment':
          return { ...state, count: state.count + 1 };
        default:
          return state;
      }
    };

    const initialUserState: UserState = {
      name: 'Rome',
      count: 0,
    };

    const { result } = renderHook(() =>
      useLocalStorageReducer('user-state', reducer, initialUserState),
    );

    act(() => {
      result.current[1]({ type: 'increment' });
    });

    expect(JSON.parse(localStorage.getItem('user-state')!)).toEqual({
      name: 'Rome',
      count: 1,
    });
  });

  it('uses initialState when stored JSON is invalid', () => {
    localStorage.setItem(storageKey, 'invalid-json');

    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    const { result } = renderHook(() =>
      useLocalStorageReducer(storageKey, counterReducer, initialState),
    );

    expect(result.current[0]).toBe(initialState);

    expect(consoleError).toHaveBeenCalledWith(
      `Error reading "${storageKey}" from localStorage:`,
      expect.any(SyntaxError),
    );
  });

  it('handles localStorage write errors without losing state', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage quota exceeded');
    });

    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    const { result } = renderHook(() =>
      useLocalStorageReducer(storageKey, counterReducer, initialState),
    );

    act(() => {
      result.current[1]({ type: 'increment' });
    });

    expect(result.current[0]).toBe(1);

    expect(consoleError).toHaveBeenCalledWith(
      `Error saving "${storageKey}" to localStorage:`,
      expect.any(Error),
    );
  });

  it('saves current state under a new key when key changes', () => {
    const { result, rerender } = renderHook(
      ({ key }) => useLocalStorageReducer(key, counterReducer, initialState),
      {
        initialProps: { key: 'first-key' },
      },
    );

    act(() => {
      result.current[1]({ type: 'increment' });
    });

    rerender({ key: 'second-key' });

    expect(result.current[0]).toBe(1);
    expect(localStorage.getItem('second-key')).toBe('1');
  });
});
