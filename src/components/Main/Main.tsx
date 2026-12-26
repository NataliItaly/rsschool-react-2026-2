import { useState, useEffect } from 'react';
import { useSearchParams, Outlet, useMatch, useNavigate } from 'react-router-dom';
import type { Character } from '../../api/api';
import Search from '../Search/Search';
import CardList from '../CardList/CardList';
import fetchCharacters from '../../api/api';
import Pagination from '../Pagination/Pagination';
import './main.css';

export type PageState = {
  items: Character[];
  loading: boolean;
  error: string | null;
  hasNext: boolean;
};

export function getValidPage(value: string | null): number {
  const page = Number(value);

  return Number.isInteger(page) && page > 0 ? page : 1;
}

export default function Main() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = getValidPage(searchParams.get('page'));
  const search = searchParams.get('search') ?? '';
  const navigate = useNavigate();

  useEffect(() => {
    const pageParam = searchParams.get('page');
    const validPage = getValidPage(pageParam);

    if (pageParam !== String(validPage)) {
      const params = new URLSearchParams(searchParams);
      params.set('page', String(validPage));

      setSearchParams(params, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    // Ensure page always exists in URL
    if (!searchParams.get('page')) {
      const params = new URLSearchParams(searchParams);
      params.set('page', '1');

      setSearchParams(params, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const [pageState, setPageState] = useState<PageState>({
    items: [],
    loading: false,
    error: null,
    hasNext: true,
  });

  const detailsOpen = Boolean(useMatch('/character/:id'));

  function closeDetails() {
    navigate({ pathname: '/', search: searchParams.toString() });
  }

  const { items, loading, error, hasNext } = pageState;

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      setPageState((prev) => ({ ...prev, loading: true, error: null }));

      try {
        const data = await fetchCharacters(search, page, controller.signal);

        if (controller.signal.aborted) {
          return;
        }

        setPageState((prev) => ({
          ...prev,
          items: data.results,
          hasNext: data.info?.next !== null && data.info?.next !== undefined,
          loading: false,
        }));
      } catch (e: unknown) {
        if (controller.signal.aborted) {
          return;
        }

        console.error(e);

        setPageState((prev) => ({
          ...prev,
          error: 'Failed to load data',
          loading: false,
        }));
      }
    }

    void loadData();

    return () => controller.abort();
  }, [search, page]);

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

  function nextPage() {
    if (!pageState.hasNext || pageState.loading) return;

    const params = new URLSearchParams(searchParams);
    params.set('page', String(page + 1));
    setSearchParams(params);
  }

  function prevPage() {
    if (page === 1 || pageState.loading) return;

    const params = new URLSearchParams(searchParams);
    params.set('page', String(page - 1));
    setSearchParams(params);
  }

  return (
    <main className="main">
      <div className={`main__inner ${detailsOpen ? 'main__inner--half' : ''}`}>
        <Search value={search} onSearch={handleSearch} />

        {loading && <p className="loading">Loading...</p>}

        {error && <p className="error">{error}</p>}

        {!loading && !error && pageState.items.length === 0 && (
          <p className="nothing-found">Nothing was found</p>
        )}

        {!loading && !error && items.length > 0 && <CardList items={items} />}

        {!loading && !error && items.length > 0 && (
          <Pagination prevPage={prevPage} page={page} nextPage={nextPage} hasNext={hasNext} />
        )}
      </div>

      {detailsOpen && (
        <div className="item-details__wrapper">
          <div className="item-details__inner">
            <button
              className="item-details__close"
              onClick={closeDetails}
              aria-label="Close details"
            >
              ✕
            </button>

            <Outlet />
          </div>
        </div>
      )}
    </main>
  );
}
