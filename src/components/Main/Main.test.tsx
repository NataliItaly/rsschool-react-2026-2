import { render, screen, waitFor, act, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route, useLocation } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Character } from '../../api/api';
import fetchCharacters from '../../api/api';
import Main from './Main';

vi.mock('../../api/api', () => ({
  default: vi.fn(),
}));

vi.mock('../Search/Search', () => ({
  default: ({ onSearch }: { onSearch: (value: string) => void }) => (
    <input aria-label="Search" onChange={(event) => onSearch(event.target.value)} />
  ),
}));

vi.mock('../CardList/CardList', () => ({
  default: ({ items }: { items: Character[] }) => (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  ),
}));

type ApiResponse = Awaited<ReturnType<typeof fetchCharacters>>;

function LocationDisplay() {
  const location = useLocation();

  return <output data-testid="location">{location.search}</output>;
}

function deferred<T>() {
  let resolve!: (value: T) => void;

  const promise = new Promise<T>((res) => {
    resolve = res;
  });

  return { promise, resolve };
}

function createResponse(name: string, hasNext = false): ApiResponse {
  return {
    results: [{ id: 1, name } as Character],
    info: {
      next: hasNext ? 'next-url' : null,
      prev: null,
      pages: hasNext ? 2 : 1,
      count: 1,
    },
  };
}

function renderMain(initialEntry = '/') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <LocationDisplay />
      <Routes>
        <Route path="/" element={<Main />}>
          <Route path="character/:id" element={<div>Character details</div>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

describe('Main', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(fetchCharacters).mockResolvedValue(createResponse('Rick Sanchez'));
  });

  it('shows loading state while fetching characters', async () => {
    const request = deferred<ApiResponse>();

    vi.mocked(fetchCharacters).mockReturnValue(request.promise);

    renderMain();

    expect(screen.getByText('Loading...')).toBeInTheDocument();

    await act(async () => {
      request.resolve(createResponse('Rick'));
      await request.promise;
    });

    expect(await screen.findByText('Rick')).toBeInTheDocument();
    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
  });
  it('shows Nothing was found when API returns an empty result', async () => {
    vi.mocked(fetchCharacters).mockResolvedValue({
      results: [],
      info: {
        next: null,
        prev: null,
        pages: 0,
        count: 0,
      },
    });

    renderMain();

    expect(await screen.findByText('Nothing was found')).toBeInTheDocument();
  });
  it('shows error message when API request fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});

    vi.mocked(fetchCharacters).mockRejectedValue(new Error('API error'));

    renderMain();

    expect(await screen.findByText('Failed to load data')).toBeInTheDocument();

    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
  });
  it('cancels the previous request when search changes', async () => {
    const firstRequest = deferred<ApiResponse>();
    const secondRequest = deferred<ApiResponse>();

    vi.mocked(fetchCharacters)
      .mockReturnValueOnce(firstRequest.promise)
      .mockReturnValueOnce(secondRequest.promise);

    renderMain();

    await waitFor(() => {
      expect(fetchCharacters).toHaveBeenCalledTimes(1);
    });

    const firstSignal = vi.mocked(fetchCharacters).mock.calls[0][2];

    expect(firstSignal).toBeInstanceOf(AbortSignal);

    fireEvent.change(screen.getByRole('textbox', { name: 'Search' }), {
      target: { value: 'Morty' },
    });

    await waitFor(() => {
      expect(fetchCharacters).toHaveBeenCalledTimes(2);
    });

    expect(firstSignal?.aborted).toBe(true);

    const secondSignal = vi.mocked(fetchCharacters).mock.calls[1][2];

    expect(secondSignal?.aborted).toBe(false);

    await act(async () => {
      secondRequest.resolve(createResponse('Morty'));
      await secondRequest.promise;
    });

    expect(await screen.findByText('Morty')).toBeInTheDocument();

    // Simulate an old request resolving despite cancellation.
    await act(async () => {
      firstRequest.resolve(createResponse('Rick'));
      await firstRequest.promise;
    });

    expect(screen.getByText('Morty')).toBeInTheDocument();
    expect(screen.queryByText('Rick')).not.toBeInTheDocument();
  });

  it('uses search and page parameters from URL', async () => {
    vi.mocked(fetchCharacters).mockResolvedValue(createResponse('Rick'));

    renderMain('/?page=2&search=Rick');

    await waitFor(() => {
      expect(fetchCharacters).toHaveBeenCalledWith('Rick', 2, expect.any(AbortSignal));
    });
  });

  it('updates search parameter and resets page to 1', async () => {
    vi.mocked(fetchCharacters).mockResolvedValue(createResponse('Morty'));

    renderMain('/?page=3');

    fireEvent.change(screen.getByRole('textbox', { name: 'Search' }), {
      target: { value: 'Morty' },
    });

    await waitFor(() => {
      const params = new URLSearchParams(screen.getByTestId('location').textContent);

      expect(params.get('search')).toBe('Morty');
      expect(params.get('page')).toBe('1');
    });

    await waitFor(() => {
      expect(fetchCharacters).toHaveBeenCalledWith('Morty', 1, expect.any(AbortSignal));
    });
  });

  it('does not fetch again when search value has not changed', async () => {
    vi.mocked(fetchCharacters).mockResolvedValue(createResponse('Morty'));

    renderMain('/?page=1&search=Morty');

    await waitFor(() => {
      expect(fetchCharacters).toHaveBeenCalledTimes(1);
    });

    fireEvent.change(screen.getByRole('textbox', { name: 'Search' }), {
      target: { value: 'Morty' },
    });

    expect(fetchCharacters).toHaveBeenCalledTimes(1);
  });
  it('removes search parameter and resets page when search is cleared', async () => {
    vi.mocked(fetchCharacters).mockResolvedValue(createResponse('Rick'));

    renderMain('/?page=3&search=Rick');

    const searchInput = screen.getByRole('textbox', { name: 'Search' });

    // Simulate an input that currently contains a search value.
    fireEvent.change(searchInput, {
      target: { value: 'Rick ' },
    });

    fireEvent.change(searchInput, {
      target: { value: '' },
    });

    await waitFor(() => {
      const params = new URLSearchParams(screen.getByTestId('location').textContent);

      expect(params.has('search')).toBe(false);
      expect(params.get('page')).toBe('1');
    });

    await waitFor(() => {
      expect(fetchCharacters).toHaveBeenLastCalledWith('', 1, expect.any(AbortSignal));
    });
  });
  it('navigates to the next page', async () => {
    vi.mocked(fetchCharacters).mockResolvedValue(createResponse('Rick', true));

    renderMain('/?page=1');

    await screen.findByText('Rick');

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    await waitFor(() => {
      const params = new URLSearchParams(screen.getByTestId('location').textContent);

      expect(params.get('page')).toBe('2');
    });

    await waitFor(() => {
      expect(fetchCharacters).toHaveBeenLastCalledWith('', 2, expect.any(AbortSignal));
    });
  });
  it('navigates to the previous page', async () => {
    vi.mocked(fetchCharacters).mockResolvedValue(createResponse('Morty', true));

    renderMain('/?page=2');

    await screen.findByText('Morty');

    fireEvent.click(screen.getByRole('button', { name: 'Prev' }));

    await waitFor(() => {
      const params = new URLSearchParams(screen.getByTestId('location').textContent);

      expect(params.get('page')).toBe('1');
    });

    await waitFor(() => {
      expect(fetchCharacters).toHaveBeenLastCalledWith('', 1, expect.any(AbortSignal));
    });
  });
  it('disables Next when there is no next page', async () => {
    vi.mocked(fetchCharacters).mockResolvedValue(createResponse('Rick'));

    renderMain('/?page=1');

    await screen.findByText('Rick');

    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
  });
  it.each(['-1', 'abc', '0', '1.5'])(
    'normalizes invalid page "%s" to page=1 in URL',
    async (invalidPage) => {
      renderMain(`/?page=${invalidPage}`);

      await waitFor(() => {
        expect(screen.getByTestId('location')).toHaveTextContent('?page=1');
      });
    },
  );
});
