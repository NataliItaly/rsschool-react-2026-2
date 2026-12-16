import { useEffect, useState } from 'react';
import executeWeatherSearch from '../api/executeWeatherSearch';
import type { WeatherData, Units } from '../types/types';

interface UseWeatherSearchOptions {
  units: Units;
  initialQuery?: string;
}

export function useWeatherSearch({ units, initialQuery }: UseWeatherSearchOptions) {
  const [searchQuery, setSearchQuery] = useState(initialQuery?.trim() ?? '');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!searchQuery) return;

    const controller = new AbortController();

    void executeWeatherSearch(
      searchQuery,
      controller.signal,
      units,
      setWeather,
      setError,
      setIsLoading,
      setSearchQuery,
    );

    return () => controller.abort();
  }, [searchQuery, units]);

  const handleSearch = (query: string) => {
    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      setError('City name is required');
      return;
    }

    setError('');
    setWeather(null);
    setIsLoading(true);
    setSearchQuery(trimmedQuery);
  };

  return {
    weather,
    isLoading,
    error,
    handleSearch,
  };
}
