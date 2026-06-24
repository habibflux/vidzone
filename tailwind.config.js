/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#E8192C',
        'primary-dark': '#B5101E',
        'primary-light': '#FF3347',
        dark: '#0A0A0F',
        'dark-2': '#111118',
        'dark-3': '#1A1A24',
        'dark-4': '#22222F',
        'card-bg': '#16161F',
        muted: '#6B6B80',
        'text-main': '#F0F0F5',
        'text-sub': '#9999AA',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      aspectRatio: {
        'portrait': '3/4',
      },
    },
  },
  plugins: [],
}
