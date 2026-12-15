import type { Units, WeatherData, GeoCity } from '../types/types';

export async function fetchWeatherByCity(
  query: string,
  units: Units,
): Promise<WeatherData> {
  const city = await geocodeCity(query);
  const weather = await fetchCurrentWeather(
    city.latitude,
    city.longitude,
    units,
  );
  return { ...weather, cityName: city.name };
}

async function geocodeCity(name: string) {
  const url =
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}` +
    `&count=1&language=en&format=json`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(
      'The search service is unavailable right now. Please try again later.',
    );
  }

  const data: { results?: GeoCity[] } = await response.json();
  const city = data.results?.[0];

  if (!city) {
    throw new Error(
      `City "${name}" not found. Check the spelling and try again.`,
    );
  }

  return {
    name: city.name,
    latitude: city.latitude,
    longitude: city.longitude,
  };
}

async function fetchCurrentWeather(lat: number, lon: number, units: Units) {
  const tempUnit = units === 'metric' ? 'celsius' : 'fahrenheit';
  const windUnit = units === 'metric' ? 'kmh' : 'mph';

  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,wind_speed_10m,weather_code` +
    `&temperature_unit=${tempUnit}&wind_speed_unit=${windUnit}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(
      'Could not load the weather. Please try again in a moment.',
    );
  }

  const data: {
    current?: {
      temperature_2m?: number;
      wind_speed_10m?: number;
      weather_code?: number;
    };
  } = await response.json();

  const current = data.current;
  if (!current || current.temperature_2m === undefined) {
    throw new Error(
      'The weather data is incomplete for this location. Please try another city.',
    );
  }

  return {
    temperature: current.temperature_2m,
    windSpeed: current.wind_speed_10m ?? 0,
    weatherCode: current.weather_code ?? 0,
  };
}
