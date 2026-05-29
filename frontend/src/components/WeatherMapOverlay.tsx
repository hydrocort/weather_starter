import { useEffect } from 'react';
import type { Location } from '../types';
import { CloseIcon, LocationIcon } from './icons';
import { WeatherMap } from './WeatherMap';
import { formatMapLocationName, formatMapWeatherLabel } from './weatherMapLabels';

interface WeatherMapOverlayProps {
  isOpen: boolean;
  locations: Location[];
  selectedId: number | null;
  onSelect: (id: number) => void;
  onClose: () => void;
}

export function WeatherMapOverlay({
  isOpen,
  locations,
  selectedId,
  onSelect,
  onClose,
}: WeatherMapOverlayProps) {
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selected = locations.find((location) => location.id === selectedId) ?? locations[0] ?? null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 p-3 backdrop-blur-md sm:p-6">
      <div className="flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/85 shadow-2xl shadow-black/40">
        <header className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
              <LocationIcon className="h-3.5 w-3.5" />
              <span>Locations Map</span>
            </div>
            {selected && (
              <div className="mt-2">
                <div className="text-lg font-medium text-white/95">
                  {formatMapLocationName(selected)}
                </div>
                <div className="text-sm text-white/70">{formatMapWeatherLabel(selected)}</div>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-white/85 hover:bg-white/[0.14]"
            aria-label="Close fullscreen map"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </header>
        <div className="min-h-0 flex-1">
          {locations.length === 0 ? (
            <div className="flex h-full items-center justify-center px-6 text-center text-sm text-white/60">
              Add a saved location from the sidebar to see it on the map.
            </div>
          ) : (
            <WeatherMap
              locations={locations}
              selectedId={selectedId}
              onSelect={onSelect}
              className="h-full"
            />
          )}
        </div>
      </div>
    </div>
  );
}
