import daisyui from 'daisyui'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        panel: '0 24px 70px rgba(15, 23, 42, 0.35)',
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        corporium: {
          primary: '#2563eb',
          secondary: '#0ea5e9',
          accent: '#334155',
          neutral: '#f8fafc',
          'base-100': '#ffffff',
          'base-200': '#f1f5f9',
          'base-300': '#e2e8f0',
          'base-content': '#0f172a',
          info: '#2563eb',
          success: '#16a34a',
          warning: '#f59e0b',
          error: '#dc2626',
        },
      },
    ],
  },
}
