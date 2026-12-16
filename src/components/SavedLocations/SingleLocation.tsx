import Button from '../Button/Button';
import type { SavedLocation } from '../../types/types';
import { convertTemperature, kilometersPerHourToMilesPerHour } from '../../utils/conversions';
import './singleLocation.css';

export interface SingleLocationProps {
  readonly location: SavedLocation;
  readonly handleRemoveLocation: (id: string) => void;
  readonly handleRefreshLocation?: (id: string) => void;
}

export default function SingleLocation({
  location,
  handleRemoveLocation,
  handleRefreshLocation,
}: SingleLocationProps) {
  const { name, weather, status, error } = location;

  const temperature = weather && convertTemperature(weather.tempC, location.units);
  const currentUnits = location.units === 'metric' ? '°C' : '°F';
  const windSpeed =
    weather &&
    (location.units === 'metric'
      ? weather.windSpeed
      : kilometersPerHourToMilesPerHour(weather.windSpeed));

  return (
    <li className="single-location">
      <h3 className="single-location__name">{name}</h3>
      {status === 'loading' && <p>Loading weather data...</p>}
      {status === 'error' && <p>Error: {error}</p>}
      {status === 'success' && weather && (
        <div className="single-location__weather">
          <p>Temperature: {`${temperature} ${currentUnits}`}</p>
          <p>Wind Speed: {`${windSpeed} ${location.units === 'metric' ? 'm/s' : 'mph'}`}</p>
          <p>Weather Code: {weather.code}</p>
        </div>
      )}
      <div className="single-location__row">
        <Button onClick={() => handleRemoveLocation(location.id)} variant="tertiary">
          Remove
        </Button>
        <Button
          onClick={() => handleRefreshLocation?.(location.id)}
          variant="secondary"
          disabled={status === 'loading'}
        >
          Refetch
        </Button>
      </div>
    </li>
  );
}
