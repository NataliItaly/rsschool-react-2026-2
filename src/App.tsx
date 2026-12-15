import { useState } from 'react';
import SearchBar from './components/SearchBar/SearchBar';
import DisplayWeather from './components/DisplayWeather/DisplayWeather';
import ErrorMessage from './components/ErrorMessage/ErrorMessage';
import Loader from './components/Loader/Loader';
import type { Units } from './types/types';
import { useWeatherSearch } from './hooks/useWeatherSearch';
import './style.css';

export function App() {
  const [units, setUnits] = useState<Units>('metric');
  const { weather, isLoading, error, handleSearch } = useWeatherSearch();

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <SearchBar onSearch={handleSearch} units={units} setUnits={setUnits} isLoading={isLoading} />
      {weather && !isLoading && <DisplayWeather weather={weather} units={units} />}
      {error && <ErrorMessage message={error} />}
      {isLoading && <Loader />}
    </main>
  );
}
