/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        wa: {
          deep: '#111b21',
          panel: '#202c33',
          header: '#202c33',
          input: '#2a3942',
          hover: '#2a3942',
          chat: '#0b141a',
          green: '#00a884',
          'green-dark': '#008f72',
          'green-light': '#25d366',
          teal: '#00a884',
          blue: '#53bdeb',
          'bubble-out': '#005c4b',
          'bubble-in': '#202c33',
          border: '#2a3942',
          'text-primary': '#e9edef',
          'text-secondary': '#8696a0',
        }
      },
      fontFamily: {
        inter: ['Inter', 'Segoe UI', 'Helvetica', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: false,
  },
}