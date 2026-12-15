export type Units = 'metric' | 'imperial';

export interface CurrentWeather {
  temperature: number;
  windSpeed: number;
  weatherCode: number;
}

export interface WeatherData {
  readonly cityName: string;
  readonly latitude: number;
  readonly longitude: number;
  readonly temperature: number;
  readonly windSpeed: number;
  readonly weatherCode: number;
}

export interface GeoCity {
  readonly name: string;
  readonly latitude: number;
  readonly longitude: number;
}
