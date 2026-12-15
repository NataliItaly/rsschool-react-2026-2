import { useState, useReducer } from 'react';
import { savedLocationsReducer } from './reducers/savedLocationsReducer';
import SearchBar from './components/SearchBar/SearchBar';
import DisplayWeather from './components/DisplayWeather/DisplayWeather';
import ErrorMessage from './components/ErrorMessage/ErrorMessage';
import Loader from './components/Loader/Loader';
import SavedLocations from './components/SavedLocatins/SavedLocations';
import type { Units } from './types/types';
import { useWeatherSearch } from './hooks/useWeatherSearch';
import './style.css';

export function App() {
  const [savedLocations, dispatch] = useReducer(savedLocationsReducer, []);
  const [units, setUnits] = useState<Units>('metric');
  const { weather, isLoading, error, handleSearch } = useWeatherSearch();

  function handleSaveLocation() {
    if (!weather) return;

    const alreadySaved = savedLocations.some(
      (location) =>
        location.latitude === weather.latitude && location.longitude === weather.longitude,
    );

    if (alreadySaved) return;

    const location = {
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
      status: 'success' as const,
    };

    dispatch({
      type: 'ADD',
      payload: location,
    });
  }

  function handleRemoveLocation(id: string) {
    dispatch({
      type: 'REMOVE',
      payload: { id },
    });
  }

  const isAlreadySaved = savedLocations.some(
    (location) =>
      location.latitude === weather?.latitude && location.longitude === weather?.longitude,
  );

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <SearchBar onSearch={handleSearch} units={units} setUnits={setUnits} isLoading={isLoading} />
      {weather && !isLoading && (
        <DisplayWeather
          weather={weather}
          units={units}
          handleSaveLocation={handleSaveLocation}
          isSaved={isAlreadySaved}
        />
      )}
      {error && <ErrorMessage message={error} />}
      {isLoading && <Loader />}
      <SavedLocations savedLocations={savedLocations} handleRemoveLocation={handleRemoveLocation} />
    </main>
  );
}
