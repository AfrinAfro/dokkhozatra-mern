/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-dark': '#450512',
        'bg-dark-elevated': '#590C1C',
        'brand-crimson': '#A0153E',
        'accent-red': '#C80A28',
        'bg-cream': '#FAF6F0',
        'bg-beige': '#EFE7DC',
        'text-light': '#FAF6F0',
        'text-light-muted': '#D4BFC5',
        'text-dark': '#450512',
        'text-dark-muted': '#63424C',
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        bangla: ['"Hind Siliguri"', 'sans-serif'],
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
