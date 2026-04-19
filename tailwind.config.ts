/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0d4a42',
          primary: '#134e4a',
          accent: '#0d9488', // Teal
          neon: '#14b8a6',   // Light Teal
          success: '#10B981'
        }
      },
      fontFamily: {
        sans: ['var(--font-outfit)'],
        arabic: ['var(--font-cairo)'],
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}
// tailwindcss intellesense