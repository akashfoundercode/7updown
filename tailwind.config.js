export default {
  content: ['./index.html', './src/**/*.js'],
  theme: {
    extend: {
      colors: { primary: '#16a34a' },
      keyframes: {
        roll: {
          '0%': { transform: 'perspective(600px) translateY(0px) rotateY(0deg) rotateZ(0deg) scale(1)' },
          '25%': { transform: 'perspective(600px) translateY(-44px) rotateY(180deg) rotateZ(-10deg) scale(1.15)' },
          '50%': { transform: 'perspective(600px) translateY(-56px) rotateY(360deg) rotateZ(0deg) scale(1.18)' },
          '75%': { transform: 'perspective(600px) translateY(-34px) rotateY(540deg) rotateZ(10deg) scale(1.12)' },
          '100%': { transform: 'perspective(600px) translateY(0px) rotateY(720deg) rotateZ(0deg) scale(1)' },
        },
        sparkle: {
          '0%': { transform: 'translateY(12px) scale(0.4)', opacity: 0 },
          '40%': { opacity: 1 },
          '100%': { transform: 'translateY(-64px) scale(1.1)', opacity: 0 },
        },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        pop: { '0%': { transform: 'scale(.6)', opacity: 0 }, '100%': { transform: 'scale(1)', opacity: 1 } },
      },
      animation: { roll: 'roll .65s ease-in-out infinite', sparkle: 'sparkle 1s ease-out infinite', float: 'float 3s ease-in-out infinite', pop: 'pop .35s ease-out' },
    },
  },
  plugins: [],
}
