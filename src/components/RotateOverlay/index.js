import React, { useState, useEffect } from 'react'
import Logo from '@/assets/logos/Neon 7 Up Down Casino Logo.png'
const h = React.createElement

function isPortraitMobileOrTablet() {
  if (typeof window === 'undefined') return false
  return window.innerWidth < 1024 && window.innerHeight > window.innerWidth
}

export default function RotateOverlay() {
  const [show, setShow] = useState(isPortraitMobileOrTablet)

  useEffect(() => {
    const check = () => setShow(isPortraitMobileOrTablet())
    window.addEventListener('resize', check)
    window.addEventListener('orientationchange', check)
    return () => {
      window.removeEventListener('resize', check)
      window.removeEventListener('orientationchange', check)
    }
  }, [])

  if (!show) return null

  return h('div', { className: 'fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#040a22]/95 p-6 text-center backdrop-blur-lg' },
    h('img', { src: Logo, alt: 'Seven Up Seven Down', className: 'mb-6 h-16 w-auto object-contain drop-shadow-[0_0_20px_rgba(56,189,248,0.7)]' }),
    h('div', { className: 'mb-5 flex h-24 w-24 items-center justify-center rounded-3xl border border-yellow-300/45 bg-gradient-to-b from-[#0d2466]/90 to-[#050f33]/95 shadow-[0_0_35px_rgba(250,204,21,0.25)]' },
      h('svg', { viewBox: '0 0 64 64', className: 'h-14 w-14 text-yellow-300 animate-[spin_2.6s_ease-in-out_infinite]' },
        h('rect', { x: 19, y: 8, width: 26, height: 48, rx: 5, fill: 'none', stroke: 'currentColor', strokeWidth: 3 }),
        h('line', { x1: 28, y1: 13, x2: 36, y2: 13, stroke: '#38bdf8', strokeWidth: 2.5, strokeLinecap: 'round' }),
        h('circle', { cx: 32, cy: 50, r: 2, fill: '#38bdf8' }))),
    h('h2', { className: 'bg-gradient-to-b from-white via-yellow-200 to-amber-500 bg-clip-text text-2xl font-black uppercase tracking-wider text-transparent' }, 'Rotate Your Phone'),
    h('p', { className: 'mt-2 max-w-xs text-sm font-medium text-sky-200/85' }, 'Please turn your phone or tablet sideways to landscape mode to play.'))
}
