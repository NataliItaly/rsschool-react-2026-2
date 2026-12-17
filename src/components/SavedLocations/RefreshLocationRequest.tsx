import { useEffect } from 'react';
import { fetchWeatherByCoordinates } from '../../api/api';
import type { CachedWeather } from '../../types/types';
import type { RefreshRequest } from '../../hooks/useSavedLocations';

interface RefreshLocationRequestProps {
  readonly request: RefreshRequest;
  readonly onStart: (id: string) => void;
  readonly onSuccess: (id: string, weather: CachedWeather) => void;
  readonly onError: (id: string, error: string) => void;
  readonly onFinish: (id: string, requestId: string) => void;
}

export default function RefreshLocationRequest({
  request,
  onStart,
  onSuccess,
  onError,
  onFinish,
}: RefreshLocationRequestProps) {
  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;

    onStart(request.id);

    async function refresh() {
      try {
        const data = await fetchWeatherByCoordinates(
          request.latitude,
          request.longitude,
          controller.signal,
        );

        if (!isActive) return;

        onSuccess(request.id, {
          tempC: data.temperature,
          windSpeed: data.windSpeed,
          code: data.weatherCode,
          fetchedAt: Date.now(),
        });
      } catch (error) {
        if (!isActive || controller.signal.aborted) return;

        onError(
          request.id,
          error instanceof Error ? error.message : 'Could not refresh weather data.',
        );
      } finally {
        if (isActive) onFinish(request.id, request.requestId);
      }
    }

    void refresh();

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [onError, onFinish, onStart, onSuccess, request]);

  return null;
}
