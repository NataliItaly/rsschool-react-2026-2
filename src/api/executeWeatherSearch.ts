import { fetchWeatherByCity } from './api';
import type { WeatherData, Units } from '../types/types';

export default async function executeWeatherSearch(
  query: string,
  signal: AbortSignal,
  units: Units,
  setWeather: React.Dispatch<React.SetStateAction<WeatherData | null>>,
  setError: React.Dispatch<React.SetStateAction<string>>,
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>,
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>,
) {
  try {
    const data = await fetchWeatherByCity(query, signal);

    if (!signal.aborted) {
      setWeather(data);
    }
  } catch (err) {
    if (signal.aborted) return;

    setError(
      err instanceof Error
        ? err.message
        : 'Something went wrong. Please check your connection and try again.',
    );
  } finally {
    if (!signal.aborted) {
      setIsLoading(false);
      setSearchQuery('');
    }
  }
}
