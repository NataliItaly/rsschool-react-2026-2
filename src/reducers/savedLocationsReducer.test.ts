import { describe, it, expect } from 'vitest';
import { savedLocationsReducer } from './savedLocationsReducer';
import type { SavedLocation } from '../types/types';

const rome: SavedLocation = {
  id: 'rome-id',
  name: 'Rome',
  latitude: 41.9028,
  longitude: 12.4964,
  units: 'metric',
  weather: {
    tempC: 18,
    windSpeed: 12,
    code: 1,
    fetchedAt: 1000,
  },
  status: 'success',
};

const florence: SavedLocation = {
  id: 'florence-id',
  name: 'Florence',
  latitude: 43.7696,
  longitude: 11.2558,
  units: 'metric',
  weather: {
    tempC: 16,
    windSpeed: 8,
    code: 2,
    fetchedAt: 1000,
  },
  status: 'success',
};

const initialState: SavedLocation[] = [rome, florence];

function testAddAndRemove() {
  it('adds a new location', () => {
    const newLocation: SavedLocation = {
      id: 'pisa-id',
      name: 'Pisa',
      latitude: 43.7228,
      longitude: 10.4017,
      units: 'metric',
      status: 'success',
    };

    const result = savedLocationsReducer(initialState, {
      type: 'ADD',
      payload: newLocation,
    });

    expect(result).toHaveLength(3);
    expect(result[2]).toEqual(newLocation);
    expect(initialState).toHaveLength(2);
  });

  it('removes a location by id', () => {
    const result = savedLocationsReducer(initialState, {
      type: 'REMOVE',
      payload: { id: 'rome-id' },
    });

    expect(result).toHaveLength(1);
    expect(result[0]).toEqual(florence);
    expect(initialState).toHaveLength(2);
  });
}

function testFetchStartAndSuccess() {
  it('sets only the selected location status to loading', () => {
    const result = savedLocationsReducer(initialState, {
      type: 'FETCH_START',
      payload: { id: 'rome-id' },
    });

    expect(result[0].status).toBe('loading');
    expect(result[0].error).toBeUndefined();

    expect(result[1]).toBe(florence);
    expect(initialState[0].status).toBe('success');
  });

  it('updates weather only for the selected location', () => {
    const updatedWeather = {
      tempC: 21,
      windSpeed: 10,
      code: 0,
      fetchedAt: 2000,
    };

    const result = savedLocationsReducer(initialState, {
      type: 'FETCH_SUCCESS',
      payload: {
        id: 'rome-id',
        weather: updatedWeather,
      },
    });

    expect(result[0].status).toBe('success');
    expect(result[0].weather).toEqual(updatedWeather);
    expect(result[0].error).toBeUndefined();

    expect(result[1]).toBe(florence);
    expect(initialState[0].weather).toEqual(rome.weather);
  });
}

function testFetchError() {
  it('sets error only for the selected location and preserves cached weather', () => {
    const errorMessage = 'Could not load the weather.';

    const result = savedLocationsReducer(initialState, {
      type: 'FETCH_ERROR',
      payload: {
        id: 'rome-id',
        error: errorMessage,
      },
    });

    expect(result[0].status).toBe('error');
    expect(result[0].error).toBe(errorMessage);

    // Previous weather data must be preserved.
    expect(result[0].weather).toEqual(rome.weather);

    // Other locations must remain unchanged.
    expect(result[1]).toBe(florence);
  });
}

describe('savedLocationsReducer', () => {
  testAddAndRemove();
  testFetchStartAndSuccess();
  testFetchError();
});
