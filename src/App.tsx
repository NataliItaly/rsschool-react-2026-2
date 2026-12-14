import SearchBar from './components/SearchBar/SearchBar';
import type { Units } from './types/types';
import './style.css';

function handleSearch(query: string, units: Units) {
  console.log('Search query:', query);
  console.log('Units:', units);
}

export function App() {
  return (
    <main>
      <h1>Weather Dashboard</h1>
      <SearchBar onSearch={handleSearch} />
    </main>
  );
}
