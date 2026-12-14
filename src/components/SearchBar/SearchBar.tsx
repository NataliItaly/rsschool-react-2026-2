import React, { useState, type SubmitEventHandler } from 'react';

import SearchInput from '../SearchInput/SearchInput';
import Button from '../Button/Button';
import type { Units } from '../../types/types';
import './searchBar.css';

export interface SearchBarProps {
  readonly onSearch: (query: string, units: Units) => void;
  readonly defaultQuery?: string;
  readonly defaultUnits?: Units;
  readonly isLoading?: boolean;
}

export default function SearchBar({
  onSearch,
  defaultQuery = '',
  defaultUnits = 'metric',
  isLoading = false,
}: SearchBarProps) {
  const [searchValue, setSearchValue] = useState(defaultQuery);
  const [units, setUnits] = useState<Units>(defaultUnits);
  const [error, setError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
    if (error) setError('');
  };

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    const trimmedQuery = searchValue.trim();

    if (!trimmedQuery) {
      setError('City name is required');
      return;
    }

    setError('');
    onSearch(trimmedQuery, units);
    setSearchValue('');
  };

  const handleUnitChange = (newUnits: Units) => {
    if (newUnits !== units) {
      setUnits(newUnits);
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <SearchInput value={searchValue} onChange={handleInputChange} error={error} />
      <Button type="submit" disabled={isLoading}>
        Search
      </Button>
      <div className="search-bar__metrics">
        <Button
          variant={units === 'metric' ? 'primary' : 'secondary'}
          onClick={() => handleUnitChange('metric')}
          ariaPressed={units === 'metric'}
        >
          °C
        </Button>
        <Button
          variant={units === 'imperial' ? 'primary' : 'secondary'}
          onClick={() => handleUnitChange('imperial')}
          ariaPressed={units === 'imperial'}
        >
          °F
        </Button>
      </div>
    </form>
  );
}
