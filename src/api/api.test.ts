import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import fetchCharacters from './api';

const mockCharacters = [
  {
    id: 1,
    name: 'Rick Sanchez',
    status: 'Alive',
    image: 'rick.jpg',
    species: 'Human',
    gender: 'Male',
  },
];

const mockInfo = {
  next: 'https://rickandmortyapi.com/api/character?page=2',
  prev: null,
  pages: 2,
  count: 40,
};

function mockResponse(status: number, data: unknown = {}): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: vi.fn().mockResolvedValue(data),
  } as unknown as Response;
}

describe('fetchCharacters', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('fetches characters successfully', async () => {
    vi.mocked(fetch).mockResolvedValue(
      mockResponse(200, {
        results: mockCharacters,
        info: mockInfo,
      }),
    );

    const result = await fetchCharacters('', 1);

    expect(result.results).toEqual(mockCharacters);
    expect(result.info).toEqual(mockInfo);
  });

  it('passes search and page parameters to the API', async () => {
    vi.mocked(fetch).mockResolvedValue(
      mockResponse(200, {
        results: mockCharacters,
        info: mockInfo,
      }),
    );

    await fetchCharacters(' Rick ', 2);

    expect(fetch).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character?name=Rick&page=2',
      { signal: undefined },
    );
  });

  it('returns an empty result when API responds with 404', async () => {
    vi.mocked(fetch).mockResolvedValue(mockResponse(404));

    const result = await fetchCharacters('Unknown', 1);

    expect(result.results).toEqual([]);
    expect(result.info).toEqual({
      next: null,
      prev: null,
      pages: 0,
      count: 0,
    });
  });

  it('throws an error when API responds with another HTTP error', async () => {
    vi.mocked(fetch).mockResolvedValue(mockResponse(500));

    await expect(fetchCharacters('', 1)).rejects.toThrow('API error');
  });

  it('passes AbortSignal to fetch', async () => {
    const controller = new AbortController();

    vi.mocked(fetch).mockResolvedValue(
      mockResponse(200, {
        results: mockCharacters,
        info: mockInfo,
      }),
    );

    await fetchCharacters('', 1, controller.signal);

    expect(fetch).toHaveBeenCalledWith(expect.any(String), {
      signal: controller.signal,
    });
  });

  it('propagates an aborted request', async () => {
    const controller = new AbortController();
    controller.abort();

    vi.mocked(fetch).mockRejectedValue(new DOMException('The operation was aborted', 'AbortError'));

    await expect(fetchCharacters('', 1, controller.signal)).rejects.toThrow(
      'The operation was aborted',
    );
  });
});
