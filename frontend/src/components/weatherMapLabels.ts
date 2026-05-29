import type { Location } from '../types';

function isFiniteNumber(value: number | null | undefined): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

export function formatMapLocationName(location: Location): string {
  const area = location.weather.area?.trim();
  if (area) return area;
  return `${location.latitude.toFixed(3)}, ${location.longitude.toFixed(3)}`;
}

export function formatMapWeatherLabel(location: Location): string {
  if (isFiniteNumber(location.weather.temperature_c)) {
    return `${Math.round(location.weather.temperature_c)}°`;
  }

  const condition = location.weather.condition?.trim();
  if (condition) return condition;

  return 'Weather unavailable';
}
