/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // Site palette chosen by the owner.
      // Readable text colors: plum on any light background; white on heather or plum.
      // slate, mauve and clay are too light for body text, so they're used only as accents.
      colors: {
        plum: '#403447', // main headings and body text, footer background
        mist: '#E5E1E8', // page background (replaces the old cream and white)
        heather: '#75647F', // buttons and the logo
        lilac: '#C4BDCE', // About section background, borders and dividers
        sand: '#C5B397', // announcements, Contact section, hero button
        slate: '#7B88AA', // accent bar under section headings
        mauve: '#AD8599', // accent stripe on service cards
        clay: '#B4877F', // accent on announcements
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
    },
  },
  plugins: [],
};
