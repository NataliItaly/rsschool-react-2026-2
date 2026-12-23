import React from 'react';
import './search.css';

type SearchProps = {
  readonly onSearch: (value: string) => void;
};

type SearchState = {
  value: string;
  lastSearch: string;
};

export default function Search({ onSearch }: SearchProps) {
  const [searchState, setSearchState] = React.useState<SearchState>({
    value: '',
    lastSearch: '',
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>): void {
    setSearchState((prev) => ({ ...prev, value: e.target.value }));
  }

  function handleSearch(): void {
    const trimmed = searchState.value.trim();

    if (trimmed === searchState.lastSearch) return;

    setSearchState((prev) => ({ ...prev, lastSearch: trimmed }));

    onSearch(trimmed);
  }

  return (
    <div className="search">
      <input className="search__input" value={searchState.value} onChange={handleChange} />
      <button className="search__btn" onClick={handleSearch}>
        Search
      </button>
    </div>
  );
}
