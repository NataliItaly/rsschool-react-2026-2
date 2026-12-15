import Button from '../Button/Button';
import type { SavedLocation } from '../../types/types';
import './singleLocation.css';

export interface SingleLocationProps {
  readonly location: SavedLocation;
  readonly handleRemoveLocation: (id: string) => void;
}

export default function SingleLocation({ location, handleRemoveLocation }: SingleLocationProps) {
  const { name, weather, status, error } = location;

  return (
    <div className="single-location">
      <h3 className="single-location__name">{name}</h3>
      {status === 'loading' && <p>Loading weather data...</p>}
      {status === 'error' && <p>Error: {error}</p>}
      {status === 'success' && weather && (
        <div className="single-location__weather">
          <p>Temperature: {weather.tempC} °C</p>
          <p>Wind Speed: {weather.windSpeed} m/s</p>
          <p>Weather Code: {weather.code}</p>
        </div>
      )}
      <Button onClick={() => handleRemoveLocation(location.id)} variant="tertiary">
        Remove
      </Button>
    </div>
  );
}
