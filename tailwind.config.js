export default {
  content: ['./index.html', './src/**/*.js'],
  theme: {
    extend: {
      colors: { primary: '#16a34a' },
      keyframes: {
        tumble: {
          '0%': { transform: 'translateY(0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(1)' },
          '30%': { transform: 'translateY(-48px) rotateX(220deg) rotateY(260deg) rotateZ(90deg) scale(1.14)' },
          '65%': { transform: 'translateY(-54px) rotateX(480deg) rotateY(520deg) rotateZ(210deg) scale(1.16)' },
          '100%': { transform: 'translateY(0px) rotateX(720deg) rotateY(720deg) rotateZ(360deg) scale(1)' },
        },
        tumble2: {
          '0%': { transform: 'translateY(0px) rotateX(20deg) rotateY(-20deg) rotateZ(0deg) scale(1)' },
          '35%': { transform: 'translateY(-52px) rotateX(-240deg) rotateY(280deg) rotateZ(-110deg) scale(1.15)' },
          '70%': { transform: 'translateY(-44px) rotateX(-500deg) rotateY(540deg) rotateZ(-230deg) scale(1.12)' },
          '100%': { transform: 'translateY(0px) rotateX(-700deg) rotateY(700deg) rotateZ(-360deg) scale(1)' },
        },
        impact: {
          '0%': { transform: 'scale(0.3)', opacity: 1 },
          '45%': { transform: 'scale(1.2)', opacity: 0.95 },
          '100%': { transform: 'scale(1.85)', opacity: 0 },
        },
        shockring: {
          '0%': { transform: 'scale(0.25)', opacity: 1 },
          '100%': { transform: 'scale(1.9)', opacity: 0 },
        },
        firework: {
          '0%': { transform: 'scale(0.15)', opacity: 0 },
          '25%': { transform: 'scale(0.95)', opacity: 1 },
          '100%': { transform: 'scale(1.45)', opacity: 0 },
        },
        confetti: {
          '0%': { transform: 'translateY(-15px) rotate(0deg) scale(0.6)', opacity: 0 },
          '20%': { opacity: 1 },
          '100%': { transform: 'translateY(140px) rotate(320deg) scale(1)', opacity: 0 },
        },
        sparkle: {
          '0%': { transform: 'translateY(16px) scale(0.4)', opacity: 0 },
          '40%': { opacity: 1 },
          '100%': { transform: 'translateY(-80px) scale(1.25)', opacity: 0 },
        },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        pop: { '0%': { transform: 'scale(.4) translateY(16px)', opacity: 0 }, '60%': { transform: 'scale(1.12) translateY(-2px)', opacity: 1 }, '100%': { transform: 'scale(1) translateY(0)', opacity: 1 } },
      },
      animation: {
        tumble: 'tumble .7s linear infinite',
        tumble2: 'tumble2 .75s linear infinite',
        impact: 'impact .75s ease-out forwards',
        shockring: 'shockring .85s ease-out forwards',
        firework: 'firework 1.25s ease-out infinite',
        confetti: 'confetti 1.6s ease-in infinite',
        sparkle: 'sparkle .9s ease-out infinite',
        float: 'float 3s ease-in-out infinite',
        pop: 'pop .45s cubic-bezier(.22,1,.36,1)',
      },
    },
  },
  plugins: [],
}
