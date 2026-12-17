import SingleLocation from './SingleLocation';
import type { SavedLocation } from '../../types/types';
import './savedLocations.css';

export interface SavedLocationsProps {
  readonly savedLocations: SavedLocation[];
  readonly handleRemoveLocation: (id: string) => void;
  readonly handleRefreshLocation?: (id: string) => void;
}

export default function SavedLocations({
  savedLocations,
  handleRemoveLocation,
  handleRefreshLocation,
}: SavedLocationsProps) {
  return (
    <div className="saved-locations">
      <h2 className="saved-locations__title">Saved Locations</h2>
      {savedLocations.length === 0 ? (
        <p className="saved-locations__no-locations">No saved locations.</p>
      ) : (
        <ul className="saved-locations__list">
          {savedLocations.map((location) => (
            <SingleLocation
              key={location.id}
              location={location}
              handleRemoveLocation={handleRemoveLocation}
              handleRefreshLocation={handleRefreshLocation}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
