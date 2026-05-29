import { useEffect, useMemo } from 'react';
import { MapContainer, Marker, TileLayer, Tooltip, useMap } from 'react-leaflet';
import L from 'leaflet';
import type { DivIcon } from 'leaflet';
import type { Location } from '../types';
import { formatMapLocationName, formatMapWeatherLabel } from './weatherMapLabels';

interface WeatherMapProps {
  locations: Location[];
  selectedId: number | null;
  onSelect: (id: number) => void;
  interactive?: boolean;
  className?: string;
}

const SINGAPORE_CENTER: [number, number] = [1.3521, 103.8198];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function createWeatherPin(location: Location, isSelected: boolean): DivIcon {
  const area = escapeHtml(formatMapLocationName(location));
  const summary = escapeHtml(formatMapWeatherLabel(location));

  return L.divIcon({
    className: 'weather-map-pin-wrapper',
    html: `
      <div class="weather-map-pin ${isSelected ? 'weather-map-pin-selected' : ''}">
        <div class="weather-map-pin__label">
          <span class="weather-map-pin__name">${area}</span>
          <span class="weather-map-pin__summary">${summary}</span>
        </div>
        <div class="weather-map-pin__stem"></div>
        <div class="weather-map-pin__dot"></div>
      </div>
    `,
    iconSize: [164, 76],
    iconAnchor: [82, 68],
    tooltipAnchor: [0, -48],
  });
}

function FitToLocations({ locations }: Pick<WeatherMapProps, 'locations'>) {
  const map = useMap();

  useEffect(() => {
    if (locations.length === 0) {
      map.setView(SINGAPORE_CENTER, 10);
      return;
    }

    if (locations.length === 1) {
      map.setView([locations[0].latitude, locations[0].longitude], 11);
      return;
    }

    const bounds = L.latLngBounds(
      locations.map((location) => [location.latitude, location.longitude] as [number, number]),
    );
    map.fitBounds(bounds, {
      padding: [36, 36],
      maxZoom: 11,
    });
  }, [locations, map]);

  return null;
}

export function WeatherMap({
  locations,
  selectedId,
  onSelect,
  interactive = true,
  className = '',
}: WeatherMapProps) {
  const center = useMemo<[number, number]>(() => {
    if (locations.length === 0) return SINGAPORE_CENTER;
    const selected = locations.find((location) => location.id === selectedId) ?? locations[0];
    return [selected.latitude, selected.longitude];
  }, [locations, selectedId]);

  return (
    <div className={`weather-map-shell ${className}`.trim()}>
      <MapContainer
        center={center}
        zoom={10}
        scrollWheelZoom={interactive}
        dragging={interactive}
        doubleClickZoom={interactive}
        touchZoom={interactive}
        boxZoom={interactive}
        keyboard={interactive}
        zoomControl={interactive}
        attributionControl={false}
        className="h-full w-full"
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <FitToLocations locations={locations} />
        {locations.map((location) => {
          const selected = location.id === selectedId;
          return (
            <Marker
              key={location.id}
              position={[location.latitude, location.longitude]}
              icon={createWeatherPin(location, selected)}
              eventHandlers={{
                click: () => onSelect(location.id),
              }}
            >
              <Tooltip direction="top" offset={[0, -56]} opacity={1} permanent={false}>
                {formatMapLocationName(location)}
              </Tooltip>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}

export type { WeatherMapProps };
