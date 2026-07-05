import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cosmic: {
          black: '#0C4F4C',
          'black-soft': '#163f3d',
          'black-card': '#F8EADB',
          gold: '#9D442A',
          'gold-light': '#BC804D',
          'gold-dark': '#78311F',
          purple: '#BC804D',
          'purple-mid': '#9D442A',
          'purple-light': '#D39A68',
          'purple-soft': '#B1CCB7',
          'purple-dark': '#F2E0C9',
          ivory: '#0C4F4C',
          'ivory-dark': '#356865',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        script: ['Caveat', 'cursive'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'cosmic-glow': 'radial-gradient(ellipse at 50% 0%, rgba(177, 204, 183, 0.55) 0%, transparent 70%)',
        'cosmic-card': 'radial-gradient(ellipse at 50% 0%, rgba(242, 224, 201, 0.8) 0%, transparent 60%)',
        'cosmic-cta': 'linear-gradient(135deg, #0C4F4C 0%, #163f3d 100%)',
        'cosmic-hero': 'linear-gradient(180deg, #F2E0C9 0%, #F8EADB 55%, #B1CCB7 100%)',
        'cosmic-purple-glow': 'radial-gradient(ellipse at 50% 0%, rgba(177, 204, 183, 0.55) 0%, rgba(188, 128, 77, 0.2) 45%, transparent 80%)',
      },
      boxShadow: {
        'gold': '0 10px 30px rgba(157, 68, 42, 0.12)',
        'gold-hover': '0 16px 38px rgba(157, 68, 42, 0.2)',
      },
      animation: {
        'twinkle': 'twinkle 4s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        twinkle: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [
    typography,
  ],
};
