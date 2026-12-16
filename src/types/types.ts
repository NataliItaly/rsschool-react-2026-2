export type Units = 'metric' | 'imperial';

export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface CurrentCity {
  readonly name: string;
  readonly latitude: number;
  readonly longitude: number;
  readonly units: Units;
}

export interface CachedWeather {
  readonly tempC: number;
  readonly windSpeed: number;
  readonly code: number;
  readonly fetchedAt: number;
}

export type SavedLocationsAction =
  | {
      type: 'ADD';
      payload: SavedLocation;
    }
  | {
      type: 'REMOVE';
      payload: { id: string };
    }
  | {
      type: 'FETCH_START';
      payload: { id: string };
    }
  | {
      type: 'FETCH_SUCCESS';
      payload: {
        id: string;
        weather: CachedWeather;
      };
    }
  | {
      type: 'FETCH_ERROR';
      payload: {
        id: string;
        error: string;
      };
    };

export interface SavedLocation {
  readonly id: string;
  readonly name: string;
  readonly latitude: number;
  readonly longitude: number;
  readonly units: Units;
  readonly weather?: CachedWeather;
  readonly status: Status;
  readonly error?: string;
}

export interface CurrentWeather {
  temperature: number;
  windSpeed: number;
  weatherCode: number;
}

export interface WeatherData extends CurrentWeather {
  readonly cityName: string;
  readonly latitude: number;
  readonly longitude: number;
}

export interface GeoCity {
  readonly name: string;
  readonly latitude: number;
  readonly longitude: number;
}
