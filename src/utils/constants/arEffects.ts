export type ArAccessoryId =
  | 'none'
  | 'cat-ears'
  | 'bunny-ears'
  | 'pink-bow'
  | 'heart-glasses'
  | 'retro-glasses'
  | 'flower-crown'
  | 'bear-ears'
  | 'angel-halo';

export type BlushStyle = 'none' | 'sakura' | 'peach' | 'berry';
export type LipTintStyle = 'none' | 'rose' | 'coral' | 'cherry';
export type CheekDetailStyle = 'none' | 'freckles' | 'hearts' | 'stars';
export type MakeupPresetId =
  | 'none'
  | 'sakura-sweet'
  | 'peach-doll'
  | 'y2k-sparkle'
  | 'sun-kissed';

export interface MakeupSettings {
  blush: BlushStyle;
  lipTint: LipTintStyle;
  cheekDetail: CheekDetailStyle;
  intensity: number; // 0.3 to 1.0
}

export interface FaceEffectsConfig {
  accessory: ArAccessoryId;
  makeup: MakeupSettings;
}

export interface ArAccessoryOption {
  id: ArAccessoryId;
  name: string;
  description: string;
}

export interface MakeupPresetOption {
  id: MakeupPresetId;
  name: string;
  description: string;
  swatch: string;
  settings: MakeupSettings;
}

export const DEFAULT_MAKEUP_SETTINGS: MakeupSettings = {
  blush: 'none',
  lipTint: 'none',
  cheekDetail: 'none',
  intensity: 0.72,
};

export const DEFAULT_FACE_EFFECTS: FaceEffectsConfig = {
  accessory: 'none',
  makeup: { ...DEFAULT_MAKEUP_SETTINGS },
};

export const AR_ACCESSORIES: ArAccessoryOption[] = [
  { id: 'none', name: 'Polos', description: 'Tanpa aksesori' },
  { id: 'cat-ears', name: 'Telinga Kucing', description: 'Telinga & kumis imut' },
  { id: 'bunny-ears', name: 'Telinga Kelinci', description: 'Kelinci pastel ceria' },
  { id: 'pink-bow', name: 'Pita Coquette', description: 'Pita sakura & kilau' },
  { id: 'heart-glasses', name: 'Kacamata Hati', description: 'Frame merah muda' },
  { id: 'retro-glasses', name: 'Kacamata Bulat', description: 'Gaya studio Jepang' },
  { id: 'flower-crown', name: 'Mahkota Bunga', description: 'Bunga daisy & sakura' },
  { id: 'bear-ears', name: 'Telinga Beruang', description: 'Teddy karamel lucu' },
  { id: 'angel-halo', name: 'Halo Bintang', description: 'Halo emas berkilau' },
];

export const MAKEUP_PRESETS: MakeupPresetOption[] = [
  {
    id: 'none',
    name: 'Natural',
    description: 'Tanpa makeup',
    swatch: '#E4E4DF',
    settings: {
      blush: 'none',
      lipTint: 'none',
      cheekDetail: 'none',
      intensity: 0.72,
    },
  },
  {
    id: 'sakura-sweet',
    name: 'Sakura Sweet',
    description: 'Blush sakura, lip rose & hati',
    swatch: '#FDA4AF',
    settings: {
      blush: 'sakura',
      lipTint: 'rose',
      cheekDetail: 'hearts',
      intensity: 0.75,
    },
  },
  {
    id: 'peach-doll',
    name: 'Peach Doll',
    description: 'Blush peach & lip coral',
    swatch: '#FDBA74',
    settings: {
      blush: 'peach',
      lipTint: 'coral',
      cheekDetail: 'none',
      intensity: 0.72,
    },
  },
  {
    id: 'y2k-sparkle',
    name: 'Y2K Sparkle',
    description: 'Blush berry, cherry & bintang',
    swatch: '#F472B6',
    settings: {
      blush: 'berry',
      lipTint: 'cherry',
      cheekDetail: 'stars',
      intensity: 0.8,
    },
  },
  {
    id: 'sun-kissed',
    name: 'Sun-Kissed',
    description: 'Peach lembut & freckles',
    swatch: '#F59E0B',
    settings: {
      blush: 'peach',
      lipTint: 'rose',
      cheekDetail: 'freckles',
      intensity: 0.68,
    },
  },
];

export const BLUSH_OPTIONS: { id: BlushStyle; name: string; color: string }[] = [
  { id: 'none', name: 'Off', color: '#E4E4DF' },
  { id: 'sakura', name: 'Sakura', color: '#FF7EA5' },
  { id: 'peach', name: 'Peach', color: '#FF9472' },
  { id: 'berry', name: 'Berry', color: '#E15284' },
];

export const LIP_TINT_OPTIONS: { id: LipTintStyle; name: string; color: string }[] = [
  { id: 'none', name: 'Off', color: '#E4E4DF' },
  { id: 'rose', name: 'Rose', color: '#E85D75' },
  { id: 'coral', name: 'Coral', color: '#F06A5B' },
  { id: 'cherry', name: 'Cherry', color: '#C82D4B' },
];

export const CHEEK_DETAIL_OPTIONS: { id: CheekDetailStyle; name: string }[] = [
  { id: 'none', name: 'Polos' },
  { id: 'freckles', name: 'Freckles' },
  { id: 'hearts', name: 'Stiker Hati' },
  { id: 'stars', name: 'Kilau Bintang' },
];

export function hasAnyMakeup(makeup: MakeupSettings): boolean {
  return (
    makeup.blush !== 'none' ||
    makeup.lipTint !== 'none' ||
    makeup.cheekDetail !== 'none'
  );
}

export function hasAnyFaceEffect(config: FaceEffectsConfig): boolean {
  return config.accessory !== 'none' || hasAnyMakeup(config.makeup);
}

export function applyMakeupPreset(presetId: MakeupPresetId): MakeupSettings {
  const found = MAKEUP_PRESETS.find((preset) => preset.id === presetId);
  return found ? { ...found.settings } : { ...DEFAULT_MAKEUP_SETTINGS };
}

export function getMatchingMakeupPreset(makeup: MakeupSettings): MakeupPresetId | null {
  for (const preset of MAKEUP_PRESETS) {
    if (
      preset.settings.blush === makeup.blush &&
      preset.settings.lipTint === makeup.lipTint &&
      preset.settings.cheekDetail === makeup.cheekDetail
    ) {
      return preset.id;
    }
  }
  return null;
}

export function getActiveFaceEffectSummary(config: FaceEffectsConfig): string | null {
  const parts: string[] = [];
  if (config.accessory !== 'none') {
    const acc = AR_ACCESSORIES.find((a) => a.id === config.accessory);
    if (acc) parts.push(acc.name);
  }
  if (hasAnyMakeup(config.makeup)) {
    const presetId = getMatchingMakeupPreset(config.makeup);
    if (presetId && presetId !== 'none') {
      const preset = MAKEUP_PRESETS.find((p) => p.id === presetId);
      if (preset) parts.push(preset.name);
    } else {
      parts.push('Makeup Kustom');
    }
  }
  return parts.length > 0 ? parts.join(' + ') : null;
}
