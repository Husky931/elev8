import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'jost': ['Jost', 'sans-serif'],
        'fjalla': ['Fjalla One', 'sans-serif'],
        'raleway': ['Raleway Dots', 'sans-serif'],
      },
      colors: {
        'elev8-cyan': '#40b0bf',
        'elev8-cyan-light': '#67cbd8',
      },
    },
  },
  plugins: [],
}
export default config
