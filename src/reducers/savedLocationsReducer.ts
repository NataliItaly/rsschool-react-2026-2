import type { SavedLocation, CachedWeather } from '../types/types';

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

export function savedLocationsReducer(
  state: SavedLocation[],
  action: SavedLocationsAction,
): SavedLocation[] {
  switch (action.type) {
    case 'ADD':
      return [...state, action.payload];

    case 'REMOVE':
      return state.filter((location) => location.id !== action.payload.id);

    case 'FETCH_START':
      return state.map((location) =>
        location.id === action.payload.id
          ? { ...location, status: 'loading', error: undefined }
          : location,
      );

    case 'FETCH_SUCCESS':
      return state.map((location) =>
        location.id === action.payload.id
          ? {
              ...location,
              weather: action.payload.weather,
              status: 'success',
              error: undefined,
            }
          : location,
      );

    case 'FETCH_ERROR':
      return state.map((location) =>
        location.id === action.payload.id
          ? {
              ...location,
              status: 'error',
              error: action.payload.error,
            }
          : location,
      );

    default:
      return state;
  }
}
