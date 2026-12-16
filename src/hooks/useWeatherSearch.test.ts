import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import executeWeatherSearch from '../api/executeWeatherSearch';
import { useWeatherSearch } from './useWeatherSearch';
import type { WeatherData } from '../types/types';

vi.mock('../api/executeWeatherSearch', () => ({
  default: vi.fn(),
}));

const weatherData: WeatherData = {
  cityName: 'Rome',
  latitude: 41.9028,
  longitude: 12.4964,
  temperature: 22,
  windSpeed: 10,
  weatherCode: 1,
};

describe('useWeatherSearch', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('initializes with default state when initialQuery is not provided', () => {
    const { result } = renderHook(() => useWeatherSearch({ units: 'metric' }));

    expect(result.current.weather).toBeNull();
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBe('');
    expect(executeWeatherSearch).not.toHaveBeenCalled();
  });

  it('starts search with the trimmed initialQuery', () => {
    renderHook(() =>
      useWeatherSearch({
        units: 'metric',
        initialQuery: '  Rome  ',
      }),
    );

    expect(executeWeatherSearch).toHaveBeenCalledWith(
      'Rome',
      expect.any(AbortSignal),
      expect.any(Function),
      expect.any(Function),
      expect.any(Function),
      expect.any(Function),
    );
  });

  it('trims the search query and starts a new search', () => {
    const { result } = renderHook(() => useWeatherSearch({ units: 'metric' }));

    act(() => {
      result.current.handleSearch('  Paris  ');
    });

    expect(executeWeatherSearch).toHaveBeenCalledWith(
      'Paris',
      expect.any(AbortSignal),
      expect.any(Function),
      expect.any(Function),
      expect.any(Function),
      expect.any(Function),
    );

    expect(result.current.isLoading).toBe(true);
    expect(result.current.error).toBe('');
    expect(result.current.weather).toBeNull();
  });

  it('sets an error when the search query is empty', () => {
    const { result } = renderHook(() => useWeatherSearch({ units: 'metric' }));

    act(() => {
      result.current.handleSearch('   ');
    });

    expect(result.current.error).toBe('City name is required');
    expect(result.current.isLoading).toBe(false);
    expect(executeWeatherSearch).not.toHaveBeenCalled();
  });

  it('updates weather state after a successful search', async () => {
    vi.mocked(executeWeatherSearch).mockImplementation(
      async (_query, _signal, setWeather, setError, setIsLoading) => {
        setWeather(weatherData);
        setError('');
        setIsLoading(false);
      },
    );

    const { result } = renderHook(() => useWeatherSearch({ units: 'metric' }));

    act(() => {
      result.current.handleSearch('Rome');
    });

    await waitFor(() => {
      expect(result.current.weather).toEqual(weatherData);
      expect(result.current.isLoading).toBe(false);
      expect(result.current.error).toBe('');
    });
  });

  it('aborts the previous request when a new search starts', async () => {
    const { result } = renderHook(() =>
      useWeatherSearch({ units: 'metric', initialQuery: 'Rome' }),
    );

    const firstSignal = vi.mocked(executeWeatherSearch).mock.calls[0][1];

    act(() => {
      result.current.handleSearch('Paris');
    });

    await waitFor(() => {
      expect(executeWeatherSearch).toHaveBeenCalledTimes(2);
    });

    expect(firstSignal.aborted).toBe(true);
  });

  it('aborts the request when the hook unmounts', () => {
    const { unmount } = renderHook(() =>
      useWeatherSearch({ units: 'metric', initialQuery: 'Rome' }),
    );

    const signal = vi.mocked(executeWeatherSearch).mock.calls[0][1];

    unmount();

    expect(signal.aborted).toBe(true);
  });
});
