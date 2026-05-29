import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { WeatherMapCard } from './WeatherMapCard';
import { WeatherMapOverlay } from './WeatherMapOverlay';
import type { Location } from '../types';

vi.mock('./WeatherMap', () => ({
  WeatherMap: ({ locations }: { locations: Location[] }) =>
    React.createElement('div', { 'data-testid': 'weather-map' }, `map:${locations.length}`),
}));

function createLocation(overrides: Partial<Location> = {}): Location {
  return {
    id: 1,
    latitude: 1.3,
    longitude: 103.8,
    created_at: '2026-05-29T00:00:00.000Z',
    weather: {
      condition: 'Fair',
      observed_at: null,
      source: null,
      area: 'Orchard',
      valid_period_text: null,
      temperature_c: 30,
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

describe('WeatherMapCard', () => {
  it('renders an empty state when there are no saved locations', () => {
    const html = renderToStaticMarkup(
      <WeatherMapCard locations={[]} selectedId={null} onSelect={() => {}} onExpand={() => {}} />,
    );

    expect(html).toContain('Add a saved location from the sidebar to see it on the map.');
  });

  it('renders the map when locations are present', () => {
    const html = renderToStaticMarkup(
      <WeatherMapCard
        locations={[createLocation()]}
        selectedId={1}
        onSelect={() => {}}
        onExpand={() => {}}
      />,
    );

    expect(html).toContain('map:1');
    expect(html).toContain('Expand');
  });
});

describe('WeatherMapOverlay', () => {
  it('renders nothing when closed', () => {
    const html = renderToStaticMarkup(
      <WeatherMapOverlay
        isOpen={false}
        locations={[createLocation()]}
        selectedId={1}
        onSelect={() => {}}
        onClose={() => {}}
      />,
    );

    expect(html).toBe('');
  });

  it('renders the selected location summary when open', () => {
    const html = renderToStaticMarkup(
      <WeatherMapOverlay
        isOpen
        locations={[createLocation()]}
        selectedId={1}
        onSelect={() => {}}
        onClose={() => {}}
      />,
    );

    expect(html).toContain('Locations Map');
    expect(html).toContain('Orchard');
    expect(html).toContain('30°');
    expect(html).toContain('map:1');
  });
});
