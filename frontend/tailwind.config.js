/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        mint: '#B7E3D4',
        bluebrand: '#252B8B',
        geargreen: '#1E9B63',
        accentred: '#D94444',
        steel: '#4B5563',
        softmint: '#E8F7F1'
      },
      boxShadow: {
        industrial: '0 28px 90px rgba(37, 43, 139, 0.15)',
        premium: '0 18px 55px rgba(37, 43, 139, 0.10), inset 0 1px 0 rgba(255,255,255,0.75)',
        hardred: '0 16px 34px rgba(37, 43, 139, 0.18), 0 0 0 1px rgba(37,43,139,0.08)'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      keyframes: {
        floatGear: {
          '0%, 100%': { transform: 'translateY(0) rotateX(58deg) rotateZ(0deg)' },
          '50%': { transform: 'translateY(-14px) rotateX(58deg) rotateZ(180deg)' }
        },
        spinSlow: {
          to: { transform: 'rotate(360deg)' }
        },
        spinReverse: {
          to: { transform: 'rotate(-360deg)' }
        }
      },
      animation: {
        floatGear: 'floatGear 12s ease-in-out infinite',
        spinSlow: 'spinSlow 18s linear infinite',
        spinReverse: 'spinReverse 10s linear infinite'
      }
    }
  },
  plugins: []
};
