/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: '#000000',
        matte: '#08090c',
        silver: {
          100: '#f4f4f5',
          200: '#e4e4e7',
          300: '#d4d4d8',
          400: '#a1a1aa',
          500: '#71717a',
        },
        cosmos: {
          900: '#040916',
          800: '#08142b',
          500: '#3b82f6',
          400: '#60a5fa',
          300: '#93c5fd',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        editorial: '0.28em',
        wideplus: '0.18em',
      },
      backgroundImage: {
        'radial-cinema': 'radial-gradient(circle at 50% 50%, rgba(29, 78, 216, 0.14), rgba(0, 0, 0, 0) 68%)',
      },
    },
  },
  plugins: [],
};
