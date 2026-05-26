const { heroui } = require('@heroui/react');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {},
  },
  plugins: [
    heroui({
      themes: {
        light: {
          colors: {
            primary: {
              DEFAULT: '#6C3FC5',
              foreground: '#FFFFFF',
            },
            focus: '#6C3FC5',
          },
        },
        dark: {
          colors: {
            primary: {
              DEFAULT: '#8B5CF6',
              foreground: '#FFFFFF',
            },
            focus: '#8B5CF6',
          },
        },
      },
    }),
  ],
};
