import { useCallback, useRef, useState } from 'react';
import { savedLocationsReducer } from '../reducers/savedLocationsReducer';
import { useLocalStorageReducer } from '../reducers/useLocalStorageReducer';
import type { CachedWeather, SavedLocation, Units, WeatherData } from '../types/types';

const initialSavedLocations: SavedLocation[] = [];

export interface RefreshRequest {
  readonly id: string;
  readonly requestId: string;
  readonly latitude: number;
  readonly longitude: number;
}

export function useSavedLocations() {
  const [savedLocations, dispatch] = useLocalStorageReducer(
    'savedLocations_v1',
    savedLocationsReducer,
    initialSavedLocations,
  );
  const [refreshRequests, setRefreshRequests] = useState<RefreshRequest[]>([]);
  const refreshingIds = useRef(new Set<string>());

  function refreshLocation(id: string) {
    const location = savedLocations.find((item) => item.id === id);

    if (!location || refreshingIds.current.has(id)) return;

    refreshingIds.current.add(id);
    setRefreshRequests((requests) => [
      ...requests,
      {
        id,
        requestId: crypto.randomUUID(),
        latitude: location.latitude,
        longitude: location.longitude,
      },
    ]);
  }

  const finishRefresh = useCallback((id: string, requestId: string) => {
    refreshingIds.current.delete(id);
    setRefreshRequests((requests) => requests.filter((request) => request.requestId !== requestId));
  }, []);

  const startRefresh = useCallback(
    (id: string) => dispatch({ type: 'FETCH_START', payload: { id } }),
    [dispatch],
  );

  const succeedRefresh = useCallback(
    (id: string, weather: CachedWeather) =>
      dispatch({ type: 'FETCH_SUCCESS', payload: { id, weather } }),
    [dispatch],
  );

  const failRefresh = useCallback(
    (id: string, error: string) => dispatch({ type: 'FETCH_ERROR', payload: { id, error } }),
    [dispatch],
  );

  function cancelRefresh(id: string) {
    refreshingIds.current.delete(id);
    setRefreshRequests((requests) => requests.filter((request) => request.id !== id));
  }

  function saveLocation(weather: WeatherData, units: Units) {
    const alreadySaved = savedLocations.some(
      (location) =>
        location.latitude === weather.latitude && location.longitude === weather.longitude,
    );

    if (alreadySaved) return;

    const location: SavedLocation = {
      id: crypto.randomUUID(),
      name: weather.cityName,
      latitude: weather.latitude,
      longitude: weather.longitude,
      units,
      weather: {
        tempC: weather.temperature,
        windSpeed: weather.windSpeed,
        code: weather.weatherCode,
        fetchedAt: Date.now(),
      },
      status: 'success',
    };

    dispatch({
      type: 'ADD',
      payload: location,
    });
  }

  function removeLocation(id: string) {
    cancelRefresh(id);
    dispatch({
      type: 'REMOVE',
      payload: { id },
    });
  }

  return {
    savedLocations,
    saveLocation,
    removeLocation,
    refreshLocation,
    refreshRequests,
    finishRefresh,
    startRefresh,
    succeedRefresh,
    failRefresh,
  };
}
