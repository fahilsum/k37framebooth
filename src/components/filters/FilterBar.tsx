import React from 'react';
import { FILTERS, FilterOption } from '../../utils/constants/filters';

interface FilterBarProps {
  selectedFilter: string;
  onSelectFilter: (filterId: string) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  selectedFilter,
  onSelectFilter
}) => {
  // Pisahkan filter jadi 2 baris (masing-masing 4)
  const firstRow = FILTERS.slice(0, 4); // Normal, Vintage, Sepia, B&W
  const secondRow = FILTERS.slice(4, 8); // Cool, Warm, Noir, Dreamy

  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
      <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
        <span>🎨</span> Filter Warna
      </h3>
      
      {/* Baris 1 - Grid 2 kolom di mobile, 4 kolom di desktop */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-2">
        {firstRow.map((filter) => (
          <FilterButton
            key={filter.id}
            filter={filter}
            isSelected={selectedFilter === filter.id}
            onSelect={onSelectFilter}
          />
        ))}
      </div>

      {/* Baris 2 - Grid 2 kolom di mobile, 4 kolom di desktop */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3">
        {secondRow.map((filter) => (
          <FilterButton
            key={filter.id}
            filter={filter}
            isSelected={selectedFilter === filter.id}
            onSelect={onSelectFilter}
          />
        ))}
      </div>

      {/* Catatan untuk Cool & Warm */}
      <div className="text-center border-t border-white/10 pt-2 mt-1">
        <p className="text-white/50 text-[10px] md:text-[12px] leading-tight">
          Preview Cool & Warm hanya estimasi. <br className="hidden md:block" />    
          Hasil akhir akan tetap Cool & Warm sesuai filter.
        </p>
      </div>
    </div>
  );
};

// Komponen tombol filter terpisah biar lebih rapi
const FilterButton: React.FC<{
  filter: FilterOption;
  isSelected: boolean;
  onSelect: (id: string) => void;
}> = ({ filter, isSelected, onSelect }) => {
  return (
    <button
      onClick={() => onSelect(filter.id)}
      className={`
        px-2 py-2 md:px-2 md:py-2 rounded-xl text-[10px] md:text-xs font-medium transition-all
        ${isSelected 
          ? 'bg-purple-500 text-white ring-2 ring-white/50' 
          : 'bg-white/20 text-white/80 hover:bg-white/30'}
      `}
      title={filter.description}
    >
      <div className="flex flex-col items-center">
        <span>{filter.name}</span>
        {filter.description && (
          <span className="text-[6px] md:text-[8px] opacity-60 mt-0.5 hidden md:block">
            {filter.description}
          </span>
        )}
      </div>
    </button>
  );
};

export default FilterBar;