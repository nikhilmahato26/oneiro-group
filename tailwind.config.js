/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0B1F3A',
        accent: '#0EA5E9',
        gold: '#D4AF37',
        bg: '#F8FAFC',
        dark: '#111827',
        grayx: '#6B7280',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 20px 50px -12px rgba(11, 31, 58, 0.35)',
        gold: '0 10px 40px -10px rgba(212, 175, 55, 0.45)',
        glass: '0 8px 32px 0 rgba(11, 31, 58, 0.18)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0B1F3A 0%, #111827 100%)',
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #F5D67B 50%, #D4AF37 100%)',
        'accent-gradient': 'linear-gradient(135deg, #0EA5E9 0%, #0B1F3A 100%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shine: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        shine: 'shine 3s linear infinite',
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
}
