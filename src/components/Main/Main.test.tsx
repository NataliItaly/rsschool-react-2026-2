import { render, screen, waitFor, act, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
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

function deferred<T>() {
  let resolve!: (value: T) => void;

  const promise = new Promise<T>((res) => {
    resolve = res;
  });

  return { promise, resolve };
}

function createResponse(name: string): ApiResponse {
  return {
    results: [{ id: 1, name } as Character],
    info: {
      next: null,
      prev: null,
      pages: 1,
      count: 1,
    },
  };
}

function renderMain() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <Routes>
        <Route path="/" element={<Main />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('Main', () => {
  beforeEach(() => {
    vi.clearAllMocks();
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
});
