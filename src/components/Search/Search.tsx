import React from 'react';
import './search.css';

type SearchProps = {
  readonly value: string;
  readonly onSearch: (value: string) => void;
};

export default function Search({ value, onSearch }: SearchProps) {
  function handleChange(e: React.ChangeEvent<HTMLInputElement>): void {
    onSearch(e.target.value);
  }

  return (
    <div className="search">
      <input className="search__input" value={value} onChange={handleChange} name="search-input" />
    </div>
  );
}
