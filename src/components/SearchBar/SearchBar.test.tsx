import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import SearchBar from './SearchBar';

describe('SearchBar', () => {
  it('renders the search input, button and unit switcher', () => {
    render(<SearchBar onSearch={vi.fn()} setUnits={vi.fn()} />);

    expect(screen.getByRole('searchbox')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Search' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '°C' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '°F' })).toBeInTheDocument();
  });

  it('uses metric units by default', () => {
    render(<SearchBar onSearch={vi.fn()} setUnits={vi.fn()} />);

    expect(screen.getByRole('button', { name: '°C' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: '°F' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('submits the trimmed city name', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();

    render(<SearchBar onSearch={onSearch} setUnits={vi.fn()} />);

    const input = screen.getByRole('searchbox');

    await user.type(input, '  Rome  ');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(onSearch).toHaveBeenCalledOnce();
    expect(onSearch).toHaveBeenCalledWith('Rome');
  });

  it('clears the input after a successful submission', async () => {
    const user = userEvent.setup();

    render(<SearchBar onSearch={vi.fn()} setUnits={vi.fn()} />);

    const input = screen.getByRole('searchbox');

    await user.type(input, 'Rome');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(input).toHaveValue('');
  });

  it('shows an error when submitting an empty input', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();

    render(<SearchBar onSearch={onSearch} setUnits={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(screen.getByText('City name is required')).toBeInTheDocument();
    expect(onSearch).not.toHaveBeenCalled();
  });

  it('clears the validation error when the user starts typing', async () => {
    const user = userEvent.setup();

    render(<SearchBar onSearch={vi.fn()} setUnits={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(screen.getByText('City name is required')).toBeInTheDocument();

    await user.type(screen.getByRole('searchbox'), 'R');

    expect(screen.queryByText('City name is required')).not.toBeInTheDocument();
  });

  it('disables the search button while loading', () => {
    render(<SearchBar onSearch={vi.fn()} setUnits={vi.fn()} isLoading />);

    expect(screen.getByRole('button', { name: 'Search' })).toBeDisabled();
  });

  it('calls setUnits with imperial when Fahrenheit is selected', async () => {
    const user = userEvent.setup();
    const setUnits = vi.fn();

    render(<SearchBar onSearch={vi.fn()} setUnits={setUnits} units="metric" />);

    await user.click(screen.getByRole('button', { name: '°F' }));

    expect(setUnits).toHaveBeenCalledOnce();
    expect(setUnits).toHaveBeenCalledWith('imperial');
  });

  it('does not call setUnits when the current unit is selected again', async () => {
    const user = userEvent.setup();
    const setUnits = vi.fn();

    render(<SearchBar onSearch={vi.fn()} setUnits={setUnits} units="metric" />);

    await user.click(screen.getByRole('button', { name: '°C' }));

    expect(setUnits).not.toHaveBeenCalled();
  });
});
