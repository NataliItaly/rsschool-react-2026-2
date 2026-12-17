import { useState, useEffect } from 'react';
import Button from './components/Button/Button';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import SearchBar from './components/SearchBar/SearchBar';
import QueryResult from './components/QueryResult/QueryResult';
import ErrorTest from './components/ErrorTest/ErrorTest';
import SavedLocations from './components/SavedLocations/SavedLocations';
import RefreshLocationRequest from './components/SavedLocations/RefreshLocationRequest';
import type { Units, CurrentCity } from './types/types';
import { useWeatherSearch } from './hooks/useWeatherSearch';
import { useSavedLocations } from './hooks/useSavedLocations';
import { useLocalStorageState } from './hooks/useLocalStorageState';
import './style.css';

export function App() {
  const [units, setUnits] = useLocalStorageState<Units>('units_v1', 'metric');
  const [shouldThrow, setShouldThrow] = useState(false);
  const [currentCity, setCurrentCity] = useLocalStorageState<CurrentCity | null>(
    'currentCity',
    null,
  );
  const { weather, isLoading, error, handleSearch } = useWeatherSearch({
    units,
    initialQuery: currentCity?.name,
  });
  const {
    savedLocations,
    saveLocation,
    removeLocation,
    refreshLocation,
    refreshRequests,
    finishRefresh,
    startRefresh,
    succeedRefresh,
    failRefresh,
  } = useSavedLocations();

  useEffect(() => {
    if (!weather) return;
    setCurrentCity((prev) =>
      prev?.latitude === weather.latitude && prev.longitude === weather.longitude
        ? prev
        : {
            name: weather.cityName,
            latitude: weather.latitude,
            longitude: weather.longitude,
            units,
          },
    );
  }, [weather, setCurrentCity, units]);

  const isAlreadySaved = savedLocations.some(
    (location) =>
      location.latitude === weather?.latitude && location.longitude === weather?.longitude,
  );

  return (
    <main>
      {refreshRequests.map((request) => (
        <RefreshLocationRequest
          key={request.requestId}
          request={request}
          onStart={startRefresh}
          onSuccess={succeedRefresh}
          onError={failRefresh}
          onFinish={finishRefresh}
        />
      ))}
      <h1>Weather Dashboard</h1>
      <SearchBar onSearch={handleSearch} units={units} setUnits={setUnits} isLoading={isLoading} />

      <div className="test">
        <Button onClick={() => setShouldThrow(true)}>Trigger Error</Button>
      </div>

      <ErrorBoundary onReset={() => setShouldThrow(false)}>
        <QueryResult
          weather={weather}
          isLoading={isLoading}
          error={error}
          isAlreadySaved={isAlreadySaved}
          saveLocation={saveLocation}
          units={units}
        />
        <SavedLocations
          savedLocations={savedLocations}
          handleRemoveLocation={(id) => removeLocation(id)}
          handleRefreshLocation={(id) => refreshLocation(id)}
        />
        <ErrorTest shouldThrow={shouldThrow} />
      </ErrorBoundary>
    </main>
  );
}
