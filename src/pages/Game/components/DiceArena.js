import React from 'react'
import { Die3D } from '@/components/Die'
import { TrophyIcon } from '@/components/Icons'
import { useGameContext } from '@/context/GameContext'
import { fmt } from '@/utils/format'
import { sumColor } from '@/utils/game'
import { useBoxAdjust, boxWrapStyle, innerScaleStyle } from '@/utils/layoutAdjust'
const h = React.createElement
const DEF = { x: 0, y: 28, size: 100, tilt: 34 }

function getRing() {
  try { return { ...DEF, ...JSON.parse(localStorage.getItem('ringAdjust') || '{}') } } catch { return DEF }
}

function Firework({ className, color, delay }) {
  const rays = [...Array(12)].map((_, i) => {
    const a = (i * 30 * Math.PI) / 180
    return h('line', { key: i, x1: 50 + Math.cos(a) * 12, y1: 50 + Math.sin(a) * 12, x2: 50 + Math.cos(a) * 46, y2: 50 + Math.sin(a) * 46, stroke: color, strokeWidth: 2.8, strokeLinecap: 'round', strokeDasharray: '5 6' })
  })
  return h('svg', { viewBox: '0 0 100 100', style: { animationDelay: delay }, className: 'animate-firework pointer-events-none absolute h-32 w-32 md:h-44 md:w-44 ' + className },
    rays,
    h('circle', { cx: 50, cy: 50, r: 7, fill: color, opacity: 0.75 }))
}

const CONFETTI = [
  ['left-[12%]', 'bg-yellow-300', '0s'],
  ['left-[22%]', 'bg-cyan-300', '0.2s'],
  ['left-[32%]', 'bg-pink-400', '0.45s'],
  ['left-[45%]', 'bg-emerald-400', '0.1s'],
  ['left-[58%]', 'bg-amber-300', '0.35s'],
  ['left-[70%]', 'bg-sky-400', '0.15s'],
  ['left-[80%]', 'bg-purple-400', '0.5s'],
  ['left-[88%]', 'bg-yellow-400', '0.28s'],
]

export default function DiceArena() {
  const { dice, phase, result } = useGameContext()
  const rolling = phase === 'roll'
  const ring = getRing()
  const adj = useBoxAdjust('dice')

  return h('div', { className: 'relative flex h-[220px] w-full items-center justify-center sm:h-[240px] md:h-[270px]', style: boxWrapStyle(adj) },
    h('div', { className: 'pointer-events-none absolute inset-0 flex items-center justify-center', style: { transform: `translate(${ring.x}px, ${ring.y}px) scale(${ring.size / 100})` } },
      h('div', { className: 'relative flex items-center justify-center', style: { transform: `scaleY(${ring.tilt / 100})` } },
        h('div', { className: 'h-60 w-60 rounded-full blur-xl sm:h-72 sm:w-72 md:h-[400px] md:w-[400px] lg:h-[420px] lg:w-[420px] ' + (rolling ? 'bg-cyan-400/35' : 'bg-sky-400/15') }),
        h('div', { className: 'absolute h-60 w-60 rounded-full border-[3px] border-sky-400/30 border-t-cyan-200 border-r-sky-300/80 shadow-[0_0_50px_rgba(56,189,248,0.75)] sm:h-72 sm:w-72 md:h-[400px] md:w-[400px] lg:h-[420px] lg:w-[420px] ' + (rolling ? 'animate-[spin_0.5s_linear_infinite]' : 'animate-[spin_5s_linear_infinite]') }),
        h('div', { className: 'absolute h-44 w-44 rounded-full border-2 border-blue-400/25 border-b-cyan-200 border-l-sky-300/80 shadow-[0_0_35px_rgba(56,189,248,0.6)] sm:h-52 sm:w-52 md:h-[280px] md:w-[280px] lg:h-[300px] lg:w-[300px] ' + (rolling ? 'animate-[spin_0.4s_linear_infinite_reverse]' : 'animate-[spin_3.5s_linear_infinite_reverse]') }))),
    result && h('div', { className: 'pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden' },
      h('div', { className: 'animate-impact h-36 w-72 translate-y-12 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(254,240,138,0.95)_0%,rgba(56,189,248,0.65)_45%,transparent_75%)] blur-md' }),
      h('div', { className: 'animate-shockring absolute h-28 w-64 translate-y-12 rounded-full border-2 border-yellow-300/80 shadow-[0_0_25px_rgba(250,204,21,0.85)]' }),
      h(Firework, { className: '-left-4 -top-4 md:left-10', color: '#4ade80', delay: '0s' }),
      h(Firework, { className: '-right-4 -top-4 md:right-10', color: '#38bdf8', delay: '0.2s' }),
      h(Firework, { className: 'left-6 bottom-0 md:left-20', color: '#f472b6', delay: '0.4s' }),
      h(Firework, { className: 'right-6 bottom-0 md:right-20', color: '#facc15', delay: '0.55s' }),
      h(Firework, { className: 'left-1/4 -top-6', color: '#fb923c', delay: '0.3s' }),
      h(Firework, { className: 'right-1/4 -top-6', color: '#a78bfa', delay: '0.65s' }),
      CONFETTI.map(([pos, bg, delay], i) => h('span', { key: i, style: { animationDelay: delay }, className: 'animate-confetti absolute top-2 h-2.5 w-1.5 rounded-sm ' + pos + ' ' + bg }))),
    rolling && h('div', { className: 'pointer-events-none absolute inset-0 z-10 flex items-center justify-center' },
      h('div', { className: 'h-52 w-72 animate-pulse rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.55)_0%,rgba(250,204,21,0.25)_45%,transparent_72%)] blur-xl' }),
      [
        ['-left-20 bottom-10 text-cyan-200', '0s'],
        ['left-20 bottom-8 text-yellow-300', '0.2s'],
        ['-left-8 bottom-6 text-sky-300', '0.4s'],
        ['left-8 bottom-12 text-amber-200', '0.6s'],
        ['-left-14 bottom-16 text-emerald-300', '0.3s'],
        ['left-14 bottom-16 text-pink-300', '0.5s'],
      ].map(([cls, delay], i) => h('span', { key: i, style: { animationDelay: delay }, className: 'animate-sparkle relative text-xl drop-shadow-[0_0_10px_currentColor] ' + cls }, '✦'))),
    h('div', { className: 'relative z-20 flex translate-y-3 items-center justify-center gap-6 sm:gap-8 md:translate-y-4 md:gap-10 ' + (rolling ? 'drop-shadow-[0_0_32px_rgba(56,189,248,0.95)]' : 'animate-float') },
      h('div', { className: 'flex items-center gap-6 sm:gap-8 md:gap-10', style: innerScaleStyle(adj) },
        h(Die3D, { v: dice[0], rolling }),
        h(Die3D, { v: dice[1], rolling, alt: true }))),
    result && h('div', { className: 'animate-pop pointer-events-none absolute -top-3 z-30 flex flex-col items-center text-center md:-top-1' },
      h('div', { className: 'bg-gradient-to-b from-yellow-100 via-yellow-300 to-amber-500 bg-clip-text text-6xl font-black italic leading-none text-transparent drop-shadow-[0_4px_26px_rgba(250,204,21,0.95)] md:text-7xl' }, result.sum),
      h('div', { className: 'mt-0.5 text-sm font-black uppercase tracking-widest drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] md:text-base ' + sumColor(result.sum) }, result.name),
      result.bet > 0 && h('div', { className: 'mt-0.5 flex items-center justify-center gap-1.5 text-lg font-black tracking-wide md:text-xl ' + (result.win ? 'text-emerald-300 drop-shadow-[0_0_18px_rgba(52,211,153,0.95)]' : 'text-rose-400 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]') },
        result.win ? h(TrophyIcon, { className: 'h-5 w-5 text-yellow-300' }) : null,
        result.win ? '+ ' + fmt(result.win) : 'Better luck next time')))
}
