import type { Config } from 'tailwindcss';

// The site is styled in app/globals.css; Tailwind only supplies its reset.
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/site/**/*.{ts,tsx}'],
  theme: { extend: {} },
  plugins: [],
};

export default config;
