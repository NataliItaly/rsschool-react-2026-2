import Button from '../Button/Button';
import { convertTemperature, kilometersPerHourToMilesPerHour } from '../../utils/conversions';
import type { Units, WeatherData } from '../../types/types';
import './displayWeather.css';

export interface DisplayWeatherProps {
  readonly weather: WeatherData;
  readonly units: Units;
  readonly handleSaveLocation: () => void;
  readonly isSaved?: boolean;
}

export default function DisplayWeather({
  weather,
  units,
  handleSaveLocation,
  isSaved,
}: DisplayWeatherProps) {
  const { cityName, temperature, windSpeed } = weather;

  const convertedTemperature = convertTemperature(temperature, units);
  const convertedWindSpeed =
    units === 'metric' ? windSpeed : kilometersPerHourToMilesPerHour(windSpeed);

  return (
    <div className="display-weather">
      <h2 className="display-weather__city">{cityName}</h2>
      <div className="display-weather__info">
        <div className="display-weather__temperature">
          {convertedTemperature.toFixed(1)}°{units === 'metric' ? 'C' : 'F'}
        </div>
        <div className="display-weather__wind-speed">
          Wind: {convertedWindSpeed.toFixed(1)} {units === 'metric' ? 'km/h' : 'mph'}
        </div>
        <Button
          onClick={handleSaveLocation}
          disabled={isSaved}
          variant={isSaved ? 'secondary' : 'primary'}
        >
          {isSaved ? 'Already Saved' : 'Save Location'}
        </Button>
      </div>
    </div>
  );
}
