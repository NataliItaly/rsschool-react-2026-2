import { savedLocationsReducer } from '../reducers/savedLocationsReducer';
import { useLocalStorageReducer } from '../reducers/useLocalStorageReducer';
import type { SavedLocation, Units, WeatherData } from '../types/types';

const initialSavedLocations: SavedLocation[] = [];

export function useSavedLocations() {
  const [savedLocations, dispatch] = useLocalStorageReducer(
    'savedLocations_v1',
    savedLocationsReducer,
    initialSavedLocations,
  );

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
  };
}
