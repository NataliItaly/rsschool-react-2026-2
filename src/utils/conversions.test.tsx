import { describe, expect, it } from 'vitest';

import {
  celsiusToFahrenheit,
  kilometersPerHourToMilesPerHour,
  convertTemperature,
} from './conversions';

describe('celsiusToFahrenheit', () => {
  it('converts Celsius to Fahrenheit', () => {
    expect(celsiusToFahrenheit(0)).toBe(32);
    expect(celsiusToFahrenheit(100)).toBe(212);
    expect(celsiusToFahrenheit(20)).toBe(68);
  });

  it('handles negative temperatures', () => {
    expect(celsiusToFahrenheit(-10)).toBe(14);
  });

  it('rounds the result to the nearest integer', () => {
    expect(celsiusToFahrenheit(1)).toBe(34);
  });
});

describe('kilometersPerHourToMilesPerHour', () => {
  it('converts kilometers per hour to miles per hour', () => {
    expect(kilometersPerHourToMilesPerHour(100)).toBe(62);
    expect(kilometersPerHourToMilesPerHour(10)).toBe(6);
  });

  it('returns zero when speed is zero', () => {
    expect(kilometersPerHourToMilesPerHour(0)).toBe(0);
  });

  it('rounds the result to the nearest integer', () => {
    expect(kilometersPerHourToMilesPerHour(5)).toBe(3);
  });
});

describe('convertTemperature', () => {
  it('returns Celsius temperature for metric units', () => {
    expect(convertTemperature(20, 'metric')).toBe(20);
  });

  it('converts Celsius to Fahrenheit for imperial units', () => {
    expect(convertTemperature(20, 'imperial')).toBe(68);
  });

  it('handles zero degrees in both systems', () => {
    expect(convertTemperature(0, 'metric')).toBe(0);
    expect(convertTemperature(0, 'imperial')).toBe(32);
  });
});
