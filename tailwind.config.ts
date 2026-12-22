import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Verde Floresta Profundo (Primary Brand & Dark Accents)
        forest: {
          50: '#edf7f4',
          100: '#d3ebe4',
          200: '#a7d7cb',
          300: '#73bead',
          400: '#43a18e',
          500: '#268573',
          600: '#1b695c',
          700: '#15544a',
          800: '#0c4038',
          900: '#03362a',
          950: '#012019',
        },
        // Menta / Ciano Vibrante (Charts, Active Highlights, Badges)
        mint: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#00c49f',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
        },
        // Verde Sálvia Suave (Backgrounds, Cards, Borders)
        sage: {
          50: '#f7faf9',
          100: '#eef5f3',
          200: '#dcebe6',
          300: '#c5ded6',
          400: '#a9ccc2',
          500: '#8bb6ab',
          600: '#6f9b90',
          700: '#597e75',
          800: '#48655e',
          900: '#3c524d',
        },
        // Cores de Apoio
        neutral: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        },
        danger: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
        'app': '1.75rem',
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(0, 0, 0, 0.04), 0 1px 2px -1px rgba(0, 0, 0, 0.02)',
        'card': '0 2px 8px -2px rgba(3, 54, 42, 0.04), 0 1px 4px -1px rgba(0, 0, 0, 0.02)',
        'elevated': '0 12px 30px -4px rgba(3, 54, 42, 0.08), 0 4px 12px -2px rgba(0, 0, 0, 0.03)',
        'pill': '0 2px 6px 0 rgba(3, 54, 42, 0.15)',
        'glow': '0 0 20px rgba(0, 196, 159, 0.25)',
      },
      spacing: {
        'compact': '0.5rem',
        'dense': '0.75rem',
      }
    },
  },
  plugins: [],
};
export default config;
