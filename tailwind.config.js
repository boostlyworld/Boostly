/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      colors: {
        autumn: {
          50:  '#fff8f1',
          100: '#feeedd',
          200: '#fcd8b0',
          300: '#f9bc79',
          400: '#f59940',
          500: '#f27c1a',
          600: '#e3630d',
          700: '#bc4b0d',
          800: '#963c12',
          900: '#793313',
          950: '#411707',
        },
        bark: {
          50:  '#f9f5f0',
          100: '#f0e8db',
          200: '#dfd0b9',
          300: '#cab190',
          400: '#b38f68',
          500: '#a07550',
          600: '#936245',
          700: '#7a4e3b',
          800: '#644135',
          900: '#52372e',
          950: '#2c1c17',
        },
        leaf: {
          gold:   '#d4a017',
          amber:  '#c47c2a',
          rust:   '#b5451b',
          sage:   '#6b7c5c',
          forest: '#3d5a3e',
        }
      },
      backgroundImage: {
        'autumn-gradient': 'linear-gradient(135deg, #fff8f1 0%, #feeedd 50%, #fcd8b0 100%)',
        'harvest-gradient': 'linear-gradient(135deg, #f59940 0%, #e3630d 50%, #bc4b0d 100%)',
        'warm-gradient': 'linear-gradient(180deg, #ffffff 0%, #fff8f1 100%)',
      },
      animation: {
        'leaf-fall': 'leafFall 8s ease-in-out infinite',
        'sway': 'sway 6s ease-in-out infinite',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        leafFall: {
          '0%': { transform: 'translateY(-10px) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translateY(100vh) rotate(720deg)', opacity: '0' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
      boxShadow: {
        'warm': '0 4px 24px rgba(242, 124, 26, 0.12)',
        'warm-lg': '0 8px 48px rgba(242, 124, 26, 0.18)',
        'bark': '0 4px 24px rgba(100, 65, 53, 0.10)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}
