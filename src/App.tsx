import { useState } from 'react';
import SearchBar from './components/SearchBar/SearchBar';
import DisplayWeather from './components/DisplayWeather/DisplayWeather';
import ErrorMessage from './components/ErrorMessage/ErrorMessage';
import Loader from './components/Loader/Loader';
import SavedLocations from './components/SavedLocatins/SavedLocations';
import type { Units } from './types/types';
import { useWeatherSearch } from './hooks/useWeatherSearch';
import { useSavedLocations } from './hooks/useSavedLocations';
import './style.css';

export function App() {
  const [units, setUnits] = useState<Units>('metric');
  const { weather, isLoading, error, handleSearch } = useWeatherSearch();
  const { savedLocations, saveLocation, removeLocation } = useSavedLocations();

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
          handleSaveLocation={() => saveLocation(weather, units)}
          isSaved={isAlreadySaved}
        />
      )}
      {error && <ErrorMessage message={error} />}
      {isLoading && <Loader />}
      <SavedLocations
        savedLocations={savedLocations}
        handleRemoveLocation={(id) => removeLocation(id)}
      />
    </main>
  );
}
