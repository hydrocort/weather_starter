import type { Location } from '../types';
import { ExpandIcon, LocationIcon } from './icons';
import { WeatherMap } from './WeatherMap';

interface WeatherMapCardProps {
  locations: Location[];
  selectedId: number | null;
  onSelect: (id: number) => void;
  onExpand: () => void;
}

export function WeatherMapCard({
  locations,
  selectedId,
  onSelect,
  onExpand,
}: WeatherMapCardProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-white/15 bg-white/[0.08] backdrop-blur-xl">
      <header className="flex items-center justify-between border-b border-white/10 px-4 py-2">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
          <LocationIcon className="h-3.5 w-3.5" />
          <span>Saved Locations</span>
        </div>
        <button
          type="button"
          onClick={onExpand}
          className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.08] px-3 py-1 text-[11px] font-medium text-white/85 hover:bg-white/[0.14]"
        >
          <ExpandIcon className="h-3.5 w-3.5" />
          <span>Expand</span>
        </button>
      </header>
      {locations.length === 0 ? (
        <div className="flex min-h-[16rem] items-center justify-center px-6 text-center text-sm text-white/60">
          Add a saved location from the sidebar to see it on the map.
        </div>
      ) : (
        <div className="h-72">
          <WeatherMap locations={locations} selectedId={selectedId} onSelect={onSelect} />
        </div>
      )}
    </section>
  );
}
