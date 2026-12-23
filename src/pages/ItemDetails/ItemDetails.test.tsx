import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { vi } from 'vitest';
import ItemDetails from './ItemDetails';

describe('ItemDetails component', () => {
  function renderItemDetails(path = '/character/1') {
    return render(
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/character/:id" element={<ItemDetails />} />
        </Routes>
      </MemoryRouter>,
    );
  }

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('shows loading state', () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(
      () => new Promise(() => {}) as Promise<Response>,
    );

    renderItemDetails('/character/1');

    expect(screen.getByText(/Loading details/i)).toBeInTheDocument();
  });

  it('renders fetched character details', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      json: async () => ({
        id: 1,
        name: 'Rick Sanchez',
        image: 'rick.png',
        gender: 'Male',
        species: 'Human',
        status: 'alive',
        location: {
          name: 'Earth C-137',
        },
      }),
    } as Response);

    renderItemDetails('/character/1');

    expect(await screen.findByText(/Rick Sanchez/i)).toBeInTheDocument();

    expect(screen.getByText(/Male/i)).toBeInTheDocument();
    expect(screen.getByText(/Human/i)).toBeInTheDocument();
    expect(screen.getByText(/Earth/i)).toBeInTheDocument();
    expect(globalThis.fetch).toHaveBeenCalledWith('https://rickandmortyapi.com/api/character/1');
  });

  it('shows "No character" when fetch returns null', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      json: async () => null,
    } as Response);

    renderItemDetails('/character/1');

    expect(await screen.findByText(/No character/i)).toBeInTheDocument();
  });
  it('renders female gender style', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      json: async () => ({
        id: 2,
        name: 'Summer',
        image: 'summer.png',
        gender: 'Female',
        species: 'Human',
        status: 'alive',
        location: {
          name: 'Earth',
        },
      }),
    } as Response);

    renderItemDetails('/character/2');

    const gender = await screen.findByText('Female');

    expect(gender).toHaveClass('item-details__gender--female');
  });
  it('renders unknown gender style', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      json: async () => ({
        id: 2,
        name: 'Summer',
        image: 'summer.png',
        gender: 'some',
        species: 'Human',
        status: 'alive',
        location: {
          name: 'Earth',
        },
      }),
    } as Response);

    renderItemDetails('/character/2');

    const gender = await screen.findByText('some');

    expect(gender).toHaveClass('item-details__gender--other');
  });
  it('renders human species style', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      json: async () => ({
        id: 2,
        name: 'Summer',
        image: 'summer.png',
        gender: 'male',
        species: 'Human',
        status: 'alive',
        location: {
          name: 'Earth',
        },
      }),
    } as Response);

    renderItemDetails('/character/2');

    const species = await screen.findByText('Human');

    expect(species).toHaveClass('item-details__species--human');
  });
  it('renders alien species style', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      json: async () => ({
        id: 2,
        name: 'Summer',
        image: 'summer.png',
        gender: 'male',
        species: 'Alien',
        status: 'alive',
        location: {
          name: 'Earth',
        },
      }),
    } as Response);

    renderItemDetails('/character/2');

    const species = await screen.findByText('Alien');

    expect(species).toHaveClass('item-details__species--other-species');
  });
  it('renders status style', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      json: async () => ({
        id: 2,
        name: 'Summer',
        image: 'summer.png',
        gender: 'male',
        species: 'Human',
        status: 'alive',
        location: {
          name: 'Earth',
        },
      }),
    } as Response);

    renderItemDetails('/character/2');

    const status = await screen.findByText('alive');

    expect(status).toHaveClass('item-details__status--alive');
  });
  it('renders death status style', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      json: async () => ({
        id: 2,
        name: 'Summer',
        image: 'summer.png',
        gender: 'male',
        species: 'Human',
        status: 'death',
        location: {
          name: 'Earth',
        },
      }),
    } as Response);

    renderItemDetails('/character/2');

    const status = await screen.findByText('death');

    expect(status).toHaveClass('item-details__status--dead');
  });
});
