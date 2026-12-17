import DisplayWeather from '../DisplayWeather/DisplayWeather';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import Loader from '../Loader/Loader';
import type { Units, WeatherData } from '../../types/types';

interface QueryResultProps {
  readonly weather: WeatherData | null;
  readonly isLoading: boolean;
  readonly error: string;
  readonly isAlreadySaved: boolean;
  readonly saveLocation: (weather: WeatherData, units: Units) => void;
  readonly units: Units;
}

export default function QueryResult({
  weather,
  isLoading,
  error,
  isAlreadySaved,
  saveLocation,
  units,
}: QueryResultProps) {
  return (
    <div className="result">
      {weather && !isLoading && (
        <DisplayWeather
          weather={weather}
          units={units}
          handleSaveLocation={() => saveLocation(weather, units)}
          isSaved={isAlreadySaved}
        />
      )}
      {error && <ErrorMessage message={error} />}
      {isLoading && <Loader />}
    </div>
  );
}
