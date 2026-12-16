import { render, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { fetchWeatherByCoordinates } from '../../api/api';
import RefreshLocationRequest from './RefreshLocationRequest';

import type { CachedWeather } from '../../types/types';
import type { RefreshRequest } from '../../hooks/useSavedLocations';

vi.mock('../../api/api', () => ({
  fetchWeatherByCoordinates: vi.fn(),
}));

const request: RefreshRequest = {
  id: 'location-1',
  requestId: 'request-1',
  latitude: 41.9028,
  longitude: 12.4964,
};

const weatherData = {
  temperature: 22,
  windSpeed: 10,
  weatherCode: 1,
};

function createCallbacks() {
  return {
    onStart: vi.fn(),
    onSuccess: vi.fn(),
    onError: vi.fn(),
    onFinish: vi.fn(),
  };
}

beforeEach(() => {
  vi.clearAllMocks();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('RefreshLocationRequest', () => {
  it('starts refreshing a location on mount', async () => {
    vi.mocked(fetchWeatherByCoordinates).mockResolvedValue(weatherData);

    const callbacks = createCallbacks();

    render(<RefreshLocationRequest request={request} {...callbacks} />);

    expect(callbacks.onStart).toHaveBeenCalledWith('location-1');

    expect(fetchWeatherByCoordinates).toHaveBeenCalledWith(
      41.9028,
      12.4964,
      expect.any(AbortSignal),
    );
  });

  it('updates cached weather after a successful refresh', async () => {
    vi.mocked(fetchWeatherByCoordinates).mockResolvedValue(weatherData);

    const callbacks = createCallbacks();
    const now = 1760000000000;

    vi.spyOn(Date, 'now').mockReturnValue(now);

    render(<RefreshLocationRequest request={request} {...callbacks} />);

    const expectedWeather: CachedWeather = {
      tempC: 22,
      windSpeed: 10,
      code: 1,
      fetchedAt: now,
    };

    await waitFor(() => {
      expect(callbacks.onSuccess).toHaveBeenCalledWith('location-1', expectedWeather);
      expect(callbacks.onFinish).toHaveBeenCalledWith('location-1', 'request-1');
    });

    expect(callbacks.onError).not.toHaveBeenCalled();
  });

  it('handles an API error', async () => {
    vi.mocked(fetchWeatherByCoordinates).mockRejectedValue(new Error('Network error'));

    const callbacks = createCallbacks();

    render(<RefreshLocationRequest request={request} {...callbacks} />);

    await waitFor(() => {
      expect(callbacks.onError).toHaveBeenCalledWith('location-1', 'Network error');
      expect(callbacks.onFinish).toHaveBeenCalledWith('location-1', 'request-1');
    });

    expect(callbacks.onSuccess).not.toHaveBeenCalled();
  });

  it('uses a fallback message for a non-Error rejection', async () => {
    vi.mocked(fetchWeatherByCoordinates).mockRejectedValue('Unknown error');

    const callbacks = createCallbacks();

    render(<RefreshLocationRequest request={request} {...callbacks} />);

    await waitFor(() => {
      expect(callbacks.onError).toHaveBeenCalledWith(
        'location-1',
        'Could not refresh weather data.',
      );
    });
  });

  it('aborts the request on unmount', () => {
    vi.mocked(fetchWeatherByCoordinates).mockReturnValue(new Promise(() => {}));

    const callbacks = createCallbacks();

    const { unmount } = render(<RefreshLocationRequest request={request} {...callbacks} />);

    const signal = vi.mocked(fetchWeatherByCoordinates).mock.calls[0][2]!;

    expect(signal.aborted).toBe(false);

    unmount();

    expect(signal.aborted).toBe(true);
  });

  it('ignores a successful response after unmount', async () => {
    let resolveRequest!: (value: typeof weatherData) => void;

    vi.mocked(fetchWeatherByCoordinates).mockReturnValue(
      new Promise((resolve) => {
        resolveRequest = resolve;
      }),
    );

    const callbacks = createCallbacks();

    const { unmount } = render(<RefreshLocationRequest request={request} {...callbacks} />);

    const signal = vi.mocked(fetchWeatherByCoordinates).mock.calls[0][2];

    expect(signal).toBeInstanceOf(AbortSignal);
    expect(signal?.aborted).toBe(false);

    unmount();

    expect(signal?.aborted).toBe(true);

    resolveRequest(weatherData);

    await Promise.resolve();

    expect(callbacks.onSuccess).not.toHaveBeenCalled();
    expect(callbacks.onError).not.toHaveBeenCalled();
    expect(callbacks.onFinish).not.toHaveBeenCalled();
  });
});
