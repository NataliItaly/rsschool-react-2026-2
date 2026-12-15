import React, { useState, type SubmitEventHandler } from 'react';

import SearchInput from '../SearchInput/SearchInput';
import Button from '../Button/Button';
import UnitSwitcher from '../UnitSwitcher/UnitSwitcher';
import type { Units } from '../../types/types';
import './searchBar.css';

export interface SearchBarProps {
  readonly onSearch: (query: string) => void;
  readonly units?: Units;
  readonly isLoading?: boolean;
  readonly setUnits: (units: Units) => void;
}

export default function SearchBar({
  onSearch,
  units = 'metric',
  isLoading = false,
  setUnits,
}: SearchBarProps) {
  const [searchValue, setSearchValue] = useState('');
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
    onSearch(trimmedQuery);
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
      <UnitSwitcher units={units} handleUnitChange={handleUnitChange} />
    </form>
  );
}
