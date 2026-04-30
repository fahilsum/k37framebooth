export interface FilterOption {
  id: string;
  name: string;
  cssFilter: string; // untuk preview di video
  description?: string;
}

export const FILTERS: FilterOption[] = [
  // Baris 1 (4 filter)
  {
    id: 'none',
    name: 'Normal',
    cssFilter: 'none',
    description: 'Tanpa filter'
  },
  {
    id: 'dreamy',
    name: 'Dreamy',
    cssFilter: 'blur(1px) brightness(1.3) saturate(1.1) hue-rotate(5deg)',
    description: 'Lembut seperti mimpi'
  },
  {
    id: 'cool',
    name: 'Cool',
    cssFilter: 'contrast(1.1) brightness(1.1) hue-rotate(-15deg) saturate(1.1)',
    description: 'Nuansa kebiruan'
  },
  {
    id: 'warm',
    name: 'Warm',
    cssFilter: 'saturate(1.3) hue-rotate(-10deg) brightness(1.1)',
    description: 'Nuansa kekuningan'
  },
  
  // Baris 2 (4 filter)
  {
    id: 'noir',
    name: 'Noir',
    cssFilter: 'contrast(1.5) brightness(0.8) grayscale(0.8)',
    description: 'Film noir misterius'
  },
  {
    id: 'grayscale',
    name: 'B&W',
    cssFilter: 'grayscale(1)',
    description: 'Hitam putih'
  },
  {
    id: 'vintage',
    name: 'Vintage',
    cssFilter: 'sepia(0.5) contrast(1.2) brightness(0.9)',
    description: 'Kesan lawas'
  },
  {
    id: 'sepia',
    name: 'Sepia',
    cssFilter: 'sepia(1)',
    description: 'Nuansa klasik coklat'
  },
];

// Default filter
export const DEFAULT_FILTER = 'none';