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
    cssFilter: 'brightness(1.15) contrast(0.96) saturate(1.1)',
    description: 'Soft glow lembut & glowing'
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
    id: 'haru-film',
    name: 'Haru Film',
    cssFilter: 'brightness(1.12) contrast(1.06) saturate(1.08) hue-rotate(-8deg)',
    description: 'Tone Korea cerah & sejuk'
  },
  {
    id: 'retro-film',
    name: '90s Film',
    cssFilter: 'contrast(1.22) saturate(0.85) brightness(1.05) sepia(0.18)',
    description: 'Kamera analog retro'
  },
  {
    id: 'grayscale',
    name: 'B&W',
    cssFilter: 'grayscale(1)',
    description: 'Hitam putih klasik'
  },
  {
    id: 'noir',
    name: 'Noir',
    cssFilter: 'contrast(1.5) brightness(0.8) grayscale(0.8)',
    description: 'Film noir kontras'
  },
];

// Default filter
export const DEFAULT_FILTER = 'none';