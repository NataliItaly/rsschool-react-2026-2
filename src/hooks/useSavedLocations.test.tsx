import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi, afterEach } from 'vitest';

import { useSavedLocations } from './useSavedLocations';
import type { CachedWeather, WeatherData } from '../types/types';

const weatherData: WeatherData = {
  cityName: 'Rome',
  latitude: 41.9028,
  longitude: 12.4964,
  temperature: 22,
  windSpeed: 10,
  weatherCode: 1,
};

const updatedWeather: CachedWeather = {
  tempC: 25,
  windSpeed: 12,
  code: 2,
  fetchedAt: 1_765_000_000_000,
};

describe('useSavedLocations', () => {
  let uuidCounter = 0;

  beforeEach(() => {
    localStorage.clear();
    uuidCounter = 0;

    vi.spyOn(crypto, 'randomUUID').mockImplementation(
      () => `00000000-0000-4000-8000-${String(++uuidCounter).padStart(12, '0')}`,
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('saves a new location with weather data', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.saveLocation(weatherData, 'metric');
    });

    expect(result.current.savedLocations).toHaveLength(1);
    expect(result.current.savedLocations[0]).toEqual({
      id: '00000000-0000-4000-8000-000000000001',
      name: 'Rome',
      latitude: 41.9028,
      longitude: 12.4964,
      units: 'metric',
      weather: expect.objectContaining({
        tempC: 22,
        windSpeed: 10,
        code: 1,
      }),
      status: 'success',
    });
  });

  it('does not save a location with duplicate coordinates', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.saveLocation(weatherData, 'metric');
    });

    act(() => {
      result.current.saveLocation(weatherData, 'imperial');
    });

    expect(result.current.savedLocations).toHaveLength(1);
    expect(crypto.randomUUID).toHaveBeenCalledTimes(1);
  });

  it('removes a saved location', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.saveLocation(weatherData, 'metric');
    });

    const locationId = result.current.savedLocations[0].id;

    act(() => {
      result.current.removeLocation(locationId);
    });

    expect(result.current.savedLocations).toHaveLength(0);
  });

  it('creates a refresh request for a saved location', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.saveLocation(weatherData, 'metric');
    });

    const locationId = result.current.savedLocations[0].id;

    act(() => {
      result.current.refreshLocation(locationId);
    });

    expect(result.current.refreshRequests).toEqual([
      {
        id: locationId,
        requestId: '00000000-0000-4000-8000-000000000002',
        latitude: weatherData.latitude,
        longitude: weatherData.longitude,
      },
    ]);
  });

  it('does not create duplicate refresh requests for the same location', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.saveLocation(weatherData, 'metric');
    });

    const locationId = result.current.savedLocations[0].id;

    act(() => {
      result.current.refreshLocation(locationId);
      result.current.refreshLocation(locationId);
    });

    expect(result.current.refreshRequests).toHaveLength(1);
    expect(crypto.randomUUID).toHaveBeenCalledTimes(2);
  });

  it('finishes a refresh request and allows another refresh', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.saveLocation(weatherData, 'metric');
    });

    const locationId = result.current.savedLocations[0].id;

    act(() => {
      result.current.refreshLocation(locationId);
    });

    const requestId = result.current.refreshRequests[0].requestId;

    act(() => {
      result.current.finishRefresh(locationId, requestId);
    });

    expect(result.current.refreshRequests).toHaveLength(0);

    act(() => {
      result.current.refreshLocation(locationId);
    });

    expect(result.current.refreshRequests).toHaveLength(1);
  });

  it('sets location status to loading when refresh starts', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.saveLocation(weatherData, 'metric');
    });

    const locationId = result.current.savedLocations[0].id;

    act(() => {
      result.current.startRefresh(locationId);
    });

    expect(result.current.savedLocations[0].status).toBe('loading');
  });

  it('updates cached weather when refresh succeeds', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.saveLocation(weatherData, 'metric');
    });

    const locationId = result.current.savedLocations[0].id;

    act(() => {
      result.current.startRefresh(locationId);
      result.current.succeedRefresh(locationId, updatedWeather);
    });

    expect(result.current.savedLocations[0]).toMatchObject({
      status: 'success',
      weather: updatedWeather,
    });
  });

  it('sets error status when refresh fails', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.saveLocation(weatherData, 'metric');
    });

    const locationId = result.current.savedLocations[0].id;

    act(() => {
      result.current.startRefresh(locationId);
      result.current.failRefresh(locationId, 'Network error');
    });

    expect(result.current.savedLocations[0]).toMatchObject({
      status: 'error',
      error: 'Network error',
    });
  });

  it('removes pending refresh request when location is removed', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.saveLocation(weatherData, 'metric');
    });

    const locationId = result.current.savedLocations[0].id;

    act(() => {
      result.current.refreshLocation(locationId);
    });

    expect(result.current.refreshRequests).toHaveLength(1);

    act(() => {
      result.current.removeLocation(locationId);
    });

    expect(result.current.savedLocations).toHaveLength(0);
    expect(result.current.refreshRequests).toHaveLength(0);
  });
});
