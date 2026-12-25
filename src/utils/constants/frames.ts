import { FrameTextTheme } from '../canvas/stripLayout';

// Daftar warna background untuk photo strip (12 warna estetik)
export const STRIP_BG_COLORS = [
  { id: 'white', name: 'White', color: '#ffffff' },
  { id: 'deep-black', name: 'Deep Black', color: '#181818' },
  { id: 'warm-beige', name: 'Warm Beige', color: '#F5EBE0' },
  { id: 'sage-green', name: 'Sage Green', color: '#B7C4B7' },
  { id: 'soft-pink', name: 'Soft Pink', color: '#F8C8DC' },
  { id: 'mint', name: 'Mint', color: '#BAF8D8' },
  { id: 'sky-blue', name: 'Sky Blue', color: '#9FD7EF' },
  { id: 'pastel-yellow', name: 'Pastel Yellow', color: '#FFFBC8' },
  { id: 'lavender', name: 'Lavender', color: '#C8A2C8' },
  { id: 'mocha-brown', name: 'Mocha Brown', color: '#5C4033' },
  { id: 'classic-maroon', name: 'Classic Maroon', color: '#800000' },
  { id: 'dark-navy', name: 'Dark Navy', color: '#00004D' },
];

// Default background
export const DEFAULT_STRIP_BG = 'white';

export interface PngFrameOption {
  id: string;
  name: string;
  file: string | null;
  textTheme?: FrameTextTheme;
}

// Tambah array baru untuk PNG frames
export const PNG_FRAMES: PngFrameOption[] = [
  { id: 'none', name: 'Tanpa Frame', file: null },
  {
    id: 'nailoong',
    name: 'Nailoong (奶龙)',
    file: '/frames/nailoong.png',
    textTheme: 'warm-dark',
  },
  { id: 'kpop', name: 'K-Pop Boyband (아이돌)', file: '/frames/kpop.png' },
  { id: 'knyv2', name: 'KnY v2 (Tanjiro & Co)', file: '/frames/knyv2.png' },
  { id: 'csm', name: 'Chainsaw Man', file: '/frames/csm.png' },
  { id: 'aot', name: 'Attack on Titan', file: '/frames/aot.png' },
  { id: 'kny', name: 'Kimetsu no Yaiba', file: '/frames/kny.png' },
  {
    id: 'naruto',
    name: 'Naruto',
    file: '/frames/naruto.png',
    textTheme: 'warm-dark',
  },
  { id: 'spyfamily', name: 'Spy x Family', file: '/frames/spyfamily.png' },
  { id: 'jjk', name: 'Jujutsu Kaisen', file: '/frames/jjk.png' },
];
