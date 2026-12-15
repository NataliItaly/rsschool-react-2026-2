import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar/SearchBar';
import DisplayWeather from './components/DisplayWeather/DisplayWeather';
import ErrorMessage from './components/ErrorMessage/ErrorMessage';
import Loader from './components/Loader/Loader';
import type { Units, WeatherData } from './types/types';
import { fetchWeatherByCity } from './api/api';
import './style.css';

export function App() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [units, setUnits] = useState<Units>('metric');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!searchQuery) return;

    const controller = new AbortController();
    const signal = controller.signal;

    const runSearch = async () => {
      try {
        const data = await fetchWeatherByCity(searchQuery, signal);

        if (!signal.aborted) {
          setWeather(data);
        }
      } catch (err) {
        // Cancellation is intentional, not an application error.
        if (signal.aborted) {
          return;
        }

        setError(
          err instanceof Error
            ? err.message
            : 'Something went wrong. Please check your connection and try again.',
        );
      } finally {
        // Don't update state if this request was cancelled.
        if (!signal.aborted) {
          setIsLoading(false);
          // IMPORTANT: reset the request so that the effect doesn’t run indefinitely.
          setSearchQuery('');
        }
      }
    };

    runSearch();

    // Cleanup: cancel the request when the effect is replaced
    // or the component is unmounted.
    return () => {
      controller.abort();
    };
    // dependency: the effect is triggered when the searchRequest changes
  }, [searchQuery]);

  // 3. A handler that only issues a request but does NOT perform a fetch.
  const handleSearch = (query: string) => {
    if (!query.trim()) {
      setError('City name is required');
      return;
    }
    setError('');
    setIsLoading(true);
    setSearchQuery(query);
  };

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <SearchBar onSearch={handleSearch} units={units} setUnits={setUnits} />
      {weather && !isLoading && <DisplayWeather weather={weather} units={units} />}
      {error && <ErrorMessage message={error} />}
      {isLoading && <Loader />}
    </main>
  );
}
