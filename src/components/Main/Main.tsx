import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Search from '../Search/Search';

export type PageState = {
  loading: boolean;
  error: string | null;
  hasNext: boolean;
};

export default function Main() {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('search') ?? localStorage.getItem('search') ?? '';

  const [pageState, setPageState] = useState<PageState>({
    loading: false,
    error: null,
    hasNext: true,
  });

  const { loading, error } = pageState;

  function handleSearch(value: string) {
    const trimmed = value.trim();

    if (trimmed === search) return;

    const params = new URLSearchParams(searchParams);

    if (trimmed) {
      params.set('search', trimmed);
      setPageState((prev) => ({ ...prev, loading: true }));
    } else {
      params.delete('search');
    }

    params.set('page', '1');

    setSearchParams(params);
  }

  return (
    <main className="main flex gap-4">
      <div className={`main__inner transition-all p-5`}>
        <Search onSearch={handleSearch} />

        {loading && <p className="loading">Loading...</p>}

        {error && <p className="error">{error}</p>}
      </div>
    </main>
  );
}
