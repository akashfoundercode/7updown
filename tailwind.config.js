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
        burst: {
          '0%': { transform: 'translate(0px, 10px) rotate(0deg) scale(0.25)', opacity: 1 },
          '60%': { opacity: 1 },
          '100%': { transform: 'translate(var(--tx), var(--ty)) rotate(var(--rot)) scale(1)', opacity: 0 },
        },
        cannon: {
          '0%': { transform: 'translate(0px, 0px) rotate(0deg) scale(0.25)', opacity: 1 },
          '28%': { transform: 'translate(calc(var(--tx) * 0.52), var(--peak)) rotate(calc(var(--rot) * 0.4)) scale(1.15)', opacity: 1 },
          '68%': { transform: 'translate(var(--tx), calc(var(--peak) * 0.2 + var(--fall) * 0.45)) rotate(calc(var(--rot) * 0.8)) scale(1)', opacity: 0.95 },
          '100%': { transform: 'translate(calc(var(--tx) * 1.12), var(--fall)) rotate(var(--rot)) scale(0.8)', opacity: 0 },
        },
        confetti: {
          '0%': { transform: 'translateY(-20px) translateX(0px) rotate(0deg) scale(0.75)', opacity: 0 },
          '12%': { opacity: 1 },
          '50%': { transform: 'translateY(115px) translateX(var(--sway, 14px)) rotate(210deg) scale(1)', opacity: 1 },
          '100%': { transform: 'translateY(250px) translateX(calc(var(--sway, 14px) * -0.7)) rotate(450deg) scale(0.9)', opacity: 0 },
        },
        sparkle: {
          '0%': { transform: 'translateY(16px) scale(0.4)', opacity: 0 },
          '40%': { opacity: 1 },
          '100%': { transform: 'translateY(-80px) scale(1.25)', opacity: 0 },
        },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        pop: { '0%': { transform: 'scale(.4) translateY(16px)', opacity: 0 }, '60%': { transform: 'scale(1.12) translateY(-2px)', opacity: 1 }, '100%': { transform: 'scale(1) translateY(0)', opacity: 1 } },
        winnerReveal: {
          '0%': { transform: 'perspective(600px) scale(0.35) rotateX(28deg) translateY(14px)', opacity: 0 },
          '55%': { transform: 'perspective(600px) scale(1.08) rotateX(-4deg) translateY(-3px)', opacity: 1 },
          '100%': { transform: 'perspective(600px) scale(1) rotateX(0deg) translateY(0)', opacity: 1 },
        },
      },
      animation: {
        tumble: 'tumble .7s linear infinite',
        tumble2: 'tumble2 .75s linear infinite',
        impact: 'impact .75s ease-out forwards',
        shockring: 'shockring .85s ease-out forwards',
        burst: 'burst 1.45s cubic-bezier(.16,.84,.44,1) forwards',
        cannon: 'cannon 2.1s cubic-bezier(.18,.82,.35,1) forwards',
        confetti: 'confetti 2.2s ease-in-out infinite',
        sparkle: 'sparkle .9s ease-out infinite',
        float: 'float 3s ease-in-out infinite',
        pop: 'pop .45s cubic-bezier(.22,1,.36,1)',
        winnerReveal: 'winnerReveal .45s cubic-bezier(.22,1,.36,1) forwards',
      },
    },
  },
  plugins: [],
}
