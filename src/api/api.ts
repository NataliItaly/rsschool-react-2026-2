const BASE_URL = 'https://rickandmortyapi.com/api';

export type Character = {
  id: number;
  name: string;
  status: string;
  image: string;
  species: string;
  gender: string;
};

export default async function fetchCharacters(search: string, page: number, signal?: AbortSignal) {
  const query = new URLSearchParams();

  if (search.trim()) {
    query.append('name', search.trim());
  }

  query.append('page', String(page));

  const res = await fetch(`${BASE_URL}/character?${query.toString()}`, {
    signal,
  });

  if (res.status === 404) {
    return {
      results: [],
      info: {
        next: null,
        prev: null,
        pages: 0,
        count: 0,
      },
    };
  }

  if (!res.ok) {
    throw new Error('API error');
  }

  const data = await res.json();

  return {
    results: data.results as Character[],
    info: data.info,
  };
}
