import React from 'react';
import { Check } from 'lucide-react';
import { FILTERS, FilterOption } from '../../utils/constants/filters';

interface FilterBarProps {
  selectedFilter: string;
  onSelectFilter: (filterId: string) => void;
}

const FILTER_SWATCHES: Record<string, string> = {
  none: 'from-stone-100 via-rose-50 to-sky-50',
  dreamy: 'from-rose-100 via-pink-50 to-amber-50',
  cool: 'from-sky-200 via-blue-100 to-indigo-100',
  warm: 'from-amber-200 via-orange-100 to-yellow-50',
  'haru-film': 'from-cyan-100 via-slate-50 to-rose-100',
  'retro-film': 'from-amber-300/70 via-stone-200 to-orange-200/70',
  grayscale: 'from-zinc-700 via-zinc-400 to-zinc-200',
  noir: 'from-zinc-950 via-zinc-700 to-zinc-400',
};

export const FilterBar: React.FC<FilterBarProps> = ({
  selectedFilter,
  onSelectFilter,
}) => {
  return (
    <div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {FILTERS.map((filter) => (
          <FilterButton
            key={filter.id}
            filter={filter}
            isSelected={selectedFilter === filter.id}
            onSelect={onSelectFilter}
          />
        ))}
      </div>
    </div>
  );
};

const FilterButton: React.FC<{
  filter: FilterOption;
  isSelected: boolean;
  onSelect: (id: string) => void;
}> = ({ filter, isSelected, onSelect }) => {
  const swatchGradient = FILTER_SWATCHES[filter.id] || FILTER_SWATCHES.none;

  return (
    <button
      type="button"
      onClick={() => onSelect(filter.id)}
      aria-pressed={isSelected}
      className={`group relative text-left p-3 min-h-[64px] rounded-2xl border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shutter ${
        isSelected
          ? 'border-shutter bg-shutter-soft/75 shadow-sm'
          : 'border-studio-border bg-studio-surface hover:border-studio-ink/25 hover:bg-studio-canvas'
      }`}
      title={filter.description}
    >
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <span
          aria-hidden="true"
          className={`w-6 h-6 rounded-full bg-gradient-to-br ${swatchGradient} border border-black/10 shrink-0`}
        />
        {isSelected && (
          <span className="w-5 h-5 rounded-full bg-shutter text-white flex items-center justify-center shrink-0">
            <Check className="w-3 h-3 stroke-[2.5]" />
          </span>
        )}
      </div>

      <div className="min-w-0">
        <p className="text-xs sm:text-sm font-semibold text-studio-ink truncate">
          {filter.name}
        </p>
        {filter.description && (
          <p className="text-[11px] text-studio-subtle truncate mt-0.5">
            {filter.description}
          </p>
        )}
      </div>
    </button>
  );
};

export default FilterBar;