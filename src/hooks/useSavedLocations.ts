import { savedLocationsReducer } from '../reducers/savedLocationsReducer';
import { useLocalStorageReducer } from '../reducers/useLocalStorageReducer';
import type { SavedLocation, Units, WeatherData, CachedWeather } from '../types/types';
import { fetchWeatherByCoordinates } from '../api/api';

const initialSavedLocations: SavedLocation[] = [];

export function useSavedLocations() {
  const [savedLocations, dispatch] = useLocalStorageReducer(
    'savedLocations_v1',
    savedLocationsReducer,
    initialSavedLocations,
  );

  async function refreshLocation(id: string) {
    const location = savedLocations.find((item) => item.id === id);

    if (!location) return;

    dispatch({
      type: 'FETCH_START',
      payload: { id },
    });

    try {
      const data = await fetchWeatherByCoordinates(location.latitude, location.longitude);

      const weather: CachedWeather = {
        tempC: data.temperature,
        windSpeed: data.windSpeed,
        code: data.weatherCode,
        fetchedAt: Date.now(),
      };

      dispatch({
        type: 'FETCH_SUCCESS',
        payload: {
          id,
          weather,
        },
      });
    } catch (err) {
      dispatch({
        type: 'FETCH_ERROR',
        payload: {
          id,
          error: err instanceof Error ? err.message : 'Could not refresh weather data.',
        },
      });
    }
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
  };
}
