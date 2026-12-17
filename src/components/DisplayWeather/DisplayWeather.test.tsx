import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import DisplayWeather from './DisplayWeather';
import type { WeatherData } from '../../types/types';

const weather: WeatherData = {
  cityName: 'Rome',
  latitude: 41.9028,
  longitude: 12.4964,
  temperature: 20,
  windSpeed: 10,
  weatherCode: 1,
};

describe('DisplayWeather', () => {
  it('displays the city name', () => {
    render(<DisplayWeather weather={weather} units="metric" handleSaveLocation={vi.fn()} />);

    expect(screen.getByRole('heading', { name: 'Rome' })).toBeInTheDocument();
  });

  it('displays temperature and wind speed in metric units', () => {
    render(<DisplayWeather weather={weather} units="metric" handleSaveLocation={vi.fn()} />);

    expect(screen.getByText('20.0°C')).toBeInTheDocument();
    expect(screen.getByText('Wind: 10.0 km/h')).toBeInTheDocument();
  });

  it('displays temperature and wind speed in imperial units', () => {
    render(<DisplayWeather weather={weather} units="imperial" handleSaveLocation={vi.fn()} />);

    // 20°C = 68°F
    expect(screen.getByText('68.0°F')).toBeInTheDocument();

    // 10 km/h = 6 mph (rounded)
    expect(screen.getByText('Wind: 6.0 mph')).toBeInTheDocument();
  });

  it('renders an enabled Save Location button when location is not saved', () => {
    render(<DisplayWeather weather={weather} units="metric" handleSaveLocation={vi.fn()} />);

    const button = screen.getByRole('button', { name: 'Save Location' });

    expect(button).toBeInTheDocument();
    expect(button).toBeEnabled();
  });

  it('calls handleSaveLocation when Save Location is clicked', () => {
    const handleSaveLocation = vi.fn();

    render(
      <DisplayWeather weather={weather} units="metric" handleSaveLocation={handleSaveLocation} />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Save Location' }));

    expect(handleSaveLocation).toHaveBeenCalledOnce();
  });

  it('renders a disabled Already Saved button when location is saved', () => {
    render(
      <DisplayWeather weather={weather} units="metric" handleSaveLocation={vi.fn()} isSaved />,
    );

    const button = screen.getByRole('button', { name: 'Already Saved' });

    expect(button).toBeInTheDocument();
    expect(button).toBeDisabled();
  });

  it('does not call handleSaveLocation when location is already saved', () => {
    const handleSaveLocation = vi.fn();

    render(
      <DisplayWeather
        weather={weather}
        units="metric"
        handleSaveLocation={handleSaveLocation}
        isSaved
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Already Saved' }));

    expect(handleSaveLocation).not.toHaveBeenCalled();
  });
});
