import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: {
          primary: '#0a0a0f',
          secondary: '#13131a',
          tertiary: '#1a1a24',
        },
        border: {
          DEFAULT: 'rgba(255, 255, 255, 0.1)',
          hover: 'rgba(139, 92, 246, 0.5)',
        },
        accent: {
          primary: '#8b5cf6',
          secondary: '#a78bfa',
        },
      },
    },
  },
  plugins: [],
}
export default config

