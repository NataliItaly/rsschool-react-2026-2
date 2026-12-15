export type Units = 'metric' | 'imperial';

export interface WeatherData {
  readonly cityName: string;
  readonly temperature: number;
  readonly windSpeed: number;
  readonly weatherCode: number;
}

export interface GeoCity {
  readonly name: string;
  readonly latitude: number;
  readonly longitude: number;
}
