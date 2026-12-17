import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import UnitSwitcher from './UnitSwitcher';

describe('UnitSwitcher', () => {
  it('renders Celsius and Fahrenheit buttons', () => {
    const handleUnitChange = vi.fn();

    render(<UnitSwitcher units="metric" handleUnitChange={handleUnitChange} />);

    expect(screen.getByRole('button', { name: '°C' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '°F' })).toBeInTheDocument();
  });

  it('marks Celsius as pressed when metric units are selected', () => {
    render(<UnitSwitcher units="metric" handleUnitChange={vi.fn()} />);

    expect(screen.getByRole('button', { name: '°C' })).toHaveAttribute('aria-pressed', 'true');

    expect(screen.getByRole('button', { name: '°F' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('marks Fahrenheit as pressed when imperial units are selected', () => {
    render(<UnitSwitcher units="imperial" handleUnitChange={vi.fn()} />);

    expect(screen.getByRole('button', { name: '°C' })).toHaveAttribute('aria-pressed', 'false');

    expect(screen.getByRole('button', { name: '°F' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('calls handleUnitChange with metric when Celsius is clicked', () => {
    const handleUnitChange = vi.fn();

    render(<UnitSwitcher units="imperial" handleUnitChange={handleUnitChange} />);

    fireEvent.click(screen.getByRole('button', { name: '°C' }));

    expect(handleUnitChange).toHaveBeenCalledOnce();
    expect(handleUnitChange).toHaveBeenCalledWith('metric');
  });

  it('calls handleUnitChange with imperial when Fahrenheit is clicked', () => {
    const handleUnitChange = vi.fn();

    render(<UnitSwitcher units="metric" handleUnitChange={handleUnitChange} />);

    fireEvent.click(screen.getByRole('button', { name: '°F' }));

    expect(handleUnitChange).toHaveBeenCalledOnce();
    expect(handleUnitChange).toHaveBeenCalledWith('imperial');
  });
});
