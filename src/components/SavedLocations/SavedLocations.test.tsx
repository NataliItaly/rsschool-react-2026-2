import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import SavedLocations from './SavedLocations';
import type { SavedLocation } from '../../types/types';

const savedLocations: SavedLocation[] = [
  {
    id: 'location-1',
    name: 'Rome',
    latitude: 41.9028,
    longitude: 12.4964,
    units: 'metric',
    weather: {
      tempC: 22,
      windSpeed: 10,
      code: 1,
      fetchedAt: 1760000000000,
    },
    status: 'success',
  },
  {
    id: 'location-2',
    name: 'Paris',
    latitude: 48.8566,
    longitude: 2.3522,
    units: 'imperial',
    weather: {
      tempC: 18,
      windSpeed: 15,
      code: 2,
      fetchedAt: 1760000000000,
    },
    status: 'success',
  },
];

describe('SavedLocations', () => {
  it('renders the section heading', () => {
    render(<SavedLocations savedLocations={[]} handleRemoveLocation={vi.fn()} />);

    expect(screen.getByRole('heading', { name: 'Saved Locations' })).toBeInTheDocument();
  });

  it('displays a message when there are no saved locations', () => {
    render(<SavedLocations savedLocations={[]} handleRemoveLocation={vi.fn()} />);

    expect(screen.getByText('No saved locations.')).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('renders all saved locations', () => {
    render(<SavedLocations savedLocations={savedLocations} handleRemoveLocation={vi.fn()} />);

    expect(screen.getByText('Rome')).toBeInTheDocument();
    expect(screen.getByText('Paris')).toBeInTheDocument();

    expect(screen.getByRole('list')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  it('calls handleRemoveLocation with the correct location ID', async () => {
    const user = userEvent.setup();
    const handleRemoveLocation = vi.fn();

    render(
      <SavedLocations
        savedLocations={savedLocations}
        handleRemoveLocation={handleRemoveLocation}
      />,
    );

    const romeItem = screen.getByRole('heading', { name: 'Rome' }).closest('li');

    expect(romeItem).not.toBeNull();

    const refetchButton = within(romeItem!).getByRole('button', {
      name: 'Remove',
    });

    await user.click(refetchButton);

    expect(handleRemoveLocation).toHaveBeenCalledOnce();
    expect(handleRemoveLocation).toHaveBeenCalledWith('location-1');
  });

  it('calls handleRefreshLocation with the correct location ID', async () => {
    const user = userEvent.setup();
    const handleRefreshLocation = vi.fn();

    render(
      <SavedLocations
        savedLocations={savedLocations}
        handleRemoveLocation={vi.fn()}
        handleRefreshLocation={handleRefreshLocation}
      />,
    );

    const romeItem = screen.getByRole('heading', { name: 'Rome' }).closest('li');

    expect(romeItem).not.toBeNull();

    const refetchButton = within(romeItem!).getByRole('button', {
      name: 'Refetch',
    });

    await user.click(refetchButton);

    expect(handleRefreshLocation).toHaveBeenCalledWith('location-1');
  });
});
