/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        studio: {
          canvas: '#F9F9F7',
          surface: '#FFFFFF',
          muted: '#F1F1ED',
          border: '#E4E4DF',
          ink: '#18181B',
          subtle: '#63636B',
        },
        shutter: {
          DEFAULT: '#F43F5E',
          hover: '#E11D48',
          soft: '#FFF1F2',
          border: '#FECDD3',
        },
      },
      boxShadow: {
        studio: '0 1px 2px rgba(24, 24, 27, 0.04), 0 8px 24px -12px rgba(24, 24, 27, 0.08)',
        'studio-lg': '0 4px 12px rgba(24, 24, 27, 0.05), 0 20px 40px -18px rgba(24, 24, 27, 0.12)',
        shutter: '0 8px 20px -6px rgba(244, 63, 94, 0.45)',
      },
    },
  },
  plugins: [],
};