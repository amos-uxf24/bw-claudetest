import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist Sans', 'system-ui', 'sans-serif'],
        inter: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        'ink': '#0A0A0A',
        'ink-secondary': '#3D3D3D',
        'ink-muted': '#717171',
        'border': '#E2E2E2',
        'border-strong': '#C8C8C8',
        'surface': '#F8F9FA',
        'frost': '#E8EDF2',
      },
      letterSpacing: {
        'label': '0.22em',
      },
      maxWidth: {
        'container': '1200px',
      },
      animation: {
        'marquee': 'marquee 32s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config
