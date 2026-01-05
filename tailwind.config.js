/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        indigoDeep: '#3730A3',
        safaricomGreen: '#16A34A',
      },
      maxWidth: {
        phone: '430px',
      },
    },
  },
  plugins: [],
};

