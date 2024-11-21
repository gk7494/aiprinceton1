/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'princeton-orange': '#F58025',
        'princeton-orange-dark': '#D86A1B',
        'princeton-black': '#000000',
        'deep-navy': '#1a1a2e',
        'midnight-blue': '#16213e',
      },
      animation: {
        'gradient-flow': 'gradientFlow 15s ease infinite',
        'pattern-shift': 'patternShift 20s ease infinite',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
    },
  plugins: [],
  darkMode: 'class',
};
