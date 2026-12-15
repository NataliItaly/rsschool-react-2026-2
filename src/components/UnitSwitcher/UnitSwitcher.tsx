import Button from '../Button/Button';
import type { Units } from '../../types/types';

export interface UnitSwitcherProps {
  readonly units: Units;
  readonly handleUnitChange: (newUnits: Units) => void;
}

export default function UnitSwitcher({ units, handleUnitChange }: UnitSwitcherProps) {
  return (
    <div className="search-bar__metrics">
      <Button
        variant={units === 'metric' ? 'tertiary' : 'secondary'}
        onClick={() => handleUnitChange('metric')}
        ariaPressed={units === 'metric'}
      >
        °C
      </Button>
      <Button
        variant={units === 'imperial' ? 'tertiary' : 'secondary'}
        onClick={() => handleUnitChange('imperial')}
        ariaPressed={units === 'imperial'}
      >
        °F
      </Button>
    </div>
  );
}
