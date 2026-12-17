import type { SavedLocation, SavedLocationsAction } from '../types/types';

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
