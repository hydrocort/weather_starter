import { describe, expect, it } from 'vitest';
import { formatMapLocationName, formatMapWeatherLabel } from './weatherMapLabels';
import type { Location } from '../types';

function createLocation(overrides: Partial<Location> = {}): Location {
  return {
    id: 1,
    latitude: 1.2345,
    longitude: 103.9876,
    created_at: '2026-05-29T00:00:00.000Z',
    weather: {
      condition: 'Partly Cloudy',
      observed_at: null,
      source: null,
      area: 'Marina Bay',
      valid_period_text: null,
      temperature_c: 31.2,
      humidity_percent: null,
      rainfall_mm: null,
      wind_speed_knots: null,
      wind_direction_degrees: null,
      forecast_low_c: null,
      forecast_high_c: null,
      uv_index: null,
      psi_twenty_four_hourly: null,
      pm25_one_hourly: null,
      air_quality_region: null,
      forecast_periods: [],
      daily_forecast: [],
    },
    ...overrides,
  };
}

describe('weather map labels', () => {
  it('uses the weather area when present', () => {
    expect(formatMapLocationName(createLocation())).toBe('Marina Bay');
  });

  it('falls back to coordinates when the area is missing', () => {
    const location = createLocation({
      weather: { ...createLocation().weather, area: null },
    });

    expect(formatMapLocationName(location)).toBe('1.234, 103.988');
  });

  it('prefers rounded temperature in the summary label', () => {
    expect(formatMapWeatherLabel(createLocation())).toBe('31°');
  });

  it('falls back to condition text when temperature is missing', () => {
    const location = createLocation({
      weather: { ...createLocation().weather, temperature_c: null },
    });

    expect(formatMapWeatherLabel(location)).toBe('Partly Cloudy');
  });

  it('returns an unavailable label when both temperature and condition are missing', () => {
    const location = createLocation({
      weather: { ...createLocation().weather, temperature_c: null, condition: null },
    });

    expect(formatMapWeatherLabel(location)).toBe('Weather unavailable');
  });
});
