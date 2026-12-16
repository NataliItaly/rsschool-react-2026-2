import type { Units } from '../types/types';

export function celsiusToFahrenheit(celsius: number): number {
  return Math.round((celsius * 9) / 5 + 32);
}

export function kilometersPerHourToMilesPerHour(speed: number): number {
  return Math.round(speed * 0.621371);
}

export function convertTemperature(temperature: number, units: Units): number {
  return units === 'metric' ? temperature : celsiusToFahrenheit(temperature);
}
