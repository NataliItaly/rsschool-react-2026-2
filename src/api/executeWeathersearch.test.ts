import { beforeEach, describe, expect, it, vi } from 'vitest';

import { fetchWeatherByCity } from './api';
import executeWeatherSearch from './executeWeatherSearch';

import type { WeatherData } from '../types/types';

vi.mock('./api', () => ({
  fetchWeatherByCity: vi.fn(),
}));

const weatherData: WeatherData = {
  cityName: 'Rome',
  latitude: 41.9028,
  longitude: 12.4964,
  temperature: 22,
  windSpeed: 10,
  weatherCode: 1,
};

beforeEach(() => {
  vi.clearAllMocks();
});

function createSetters() {
  return {
    setWeather: vi.fn(),
    setError: vi.fn(),
    setIsLoading: vi.fn(),
    setSearchQuery: vi.fn(),
  };
}

describe('ExecuteWeatherSearch', () => {
  it('updates weather state after a successful search', async () => {
    vi.mocked(fetchWeatherByCity).mockResolvedValue(weatherData);

    const controller = new AbortController();
    const setters = createSetters();

    await executeWeatherSearch(
      'Rome',
      controller.signal,
      setters.setWeather,
      setters.setError,
      setters.setIsLoading,
      setters.setSearchQuery,
    );

    expect(fetchWeatherByCity).toHaveBeenCalledWith('Rome', controller.signal);

    expect(setters.setWeather).toHaveBeenCalledWith(weatherData);
    expect(setters.setError).not.toHaveBeenCalled();
    expect(setters.setIsLoading).toHaveBeenCalledWith(false);
    expect(setters.setSearchQuery).toHaveBeenCalledWith('');
  });

  it('handles an API error', async () => {
    vi.mocked(fetchWeatherByCity).mockRejectedValue(new Error('City not found'));

    const controller = new AbortController();
    const setters = createSetters();

    await executeWeatherSearch(
      'Unknown',
      controller.signal,
      setters.setWeather,
      setters.setError,
      setters.setIsLoading,
      setters.setSearchQuery,
    );

    expect(setters.setWeather).not.toHaveBeenCalled();
    expect(setters.setError).toHaveBeenCalledWith('City not found');
    expect(setters.setIsLoading).toHaveBeenCalledWith(false);
    expect(setters.setSearchQuery).toHaveBeenCalledWith('');
  });

  it('uses a fallback message for a non-Error exception', async () => {
    vi.mocked(fetchWeatherByCity).mockRejectedValue('Unknown error');

    const controller = new AbortController();
    const setters = createSetters();

    await executeWeatherSearch(
      'Rome',
      controller.signal,
      setters.setWeather,
      setters.setError,
      setters.setIsLoading,
      setters.setSearchQuery,
    );

    expect(setters.setError).toHaveBeenCalledWith(
      'Something went wrong. Please check your connection and try again.',
    );

    expect(setters.setIsLoading).toHaveBeenCalledWith(false);
    expect(setters.setSearchQuery).toHaveBeenCalledWith('');
  });

  it('ignores a successful response after request cancellation', async () => {
    let resolveRequest!: (value: WeatherData) => void;

    vi.mocked(fetchWeatherByCity).mockReturnValue(
      new Promise((resolve) => {
        resolveRequest = resolve;
      }),
    );

    const controller = new AbortController();
    const setters = createSetters();

    const searchPromise = executeWeatherSearch(
      'Rome',
      controller.signal,
      setters.setWeather,
      setters.setError,
      setters.setIsLoading,
      setters.setSearchQuery,
    );

    controller.abort();
    resolveRequest(weatherData);

    await searchPromise;

    expect(setters.setWeather).not.toHaveBeenCalled();
    expect(setters.setError).not.toHaveBeenCalled();
    expect(setters.setIsLoading).not.toHaveBeenCalled();
    expect(setters.setSearchQuery).not.toHaveBeenCalled();
  });

  it('ignores an error after request cancellation', async () => {
    let rejectRequest!: (error: Error) => void;

    vi.mocked(fetchWeatherByCity).mockReturnValue(
      new Promise((_, reject) => {
        rejectRequest = reject;
      }),
    );

    const controller = new AbortController();
    const setters = createSetters();

    const searchPromise = executeWeatherSearch(
      'Rome',
      controller.signal,
      setters.setWeather,
      setters.setError,
      setters.setIsLoading,
      setters.setSearchQuery,
    );

    controller.abort();
    rejectRequest(new Error('Request aborted'));

    await searchPromise;

    expect(setters.setWeather).not.toHaveBeenCalled();
    expect(setters.setError).not.toHaveBeenCalled();
    expect(setters.setIsLoading).not.toHaveBeenCalled();
    expect(setters.setSearchQuery).not.toHaveBeenCalled();
  });
});
