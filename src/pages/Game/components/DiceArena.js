import React from 'react'
import Die from '@/components/Die'
import { TrophyIcon } from '@/components/Icons'
import { useGameContext } from '@/context/GameContext'
import { fmt } from '@/utils/format'
import { sumColor } from '@/utils/game'
import { useBoxAdjust, boxWrapStyle, innerScaleStyle } from '@/utils/layoutAdjust'
const h = React.createElement
const big = { cls: 'h-20 w-20 rounded-2xl p-3.5 shadow-[0_18px_35px_rgba(0,0,0,.65)] sm:h-24 sm:w-24 md:h-28 md:w-28 md:rounded-3xl md:p-4', pip: 'h-3.5 w-3.5 bg-blue-700 shadow-inner sm:h-4 sm:w-4 md:h-5 md:w-5' }
const DEF = { x: 0, y: 28, size: 100, tilt: 34 }

function getRing() {
  try { return { ...DEF, ...JSON.parse(localStorage.getItem('ringAdjust') || '{}') } } catch { return DEF }
}

export default function DiceArena() {
  const { dice, phase, result } = useGameContext()
  const rolling = phase === 'roll'
  const ring = getRing()
  const adj = useBoxAdjust('dice')

  return h('div', { className: 'relative flex h-[220px] w-full items-center justify-center sm:h-[240px] md:h-[270px]', style: boxWrapStyle(adj) },
    h('div', { className: 'pointer-events-none absolute inset-0 flex items-center justify-center', style: { transform: `translate(${ring.x}px, ${ring.y}px) scale(${ring.size / 100})` } },
      h('div', { className: 'relative flex items-center justify-center', style: { transform: `scaleY(${ring.tilt / 100})` } },
        h('div', { className: 'h-60 w-60 rounded-full bg-sky-400/15 blur-xl sm:h-72 sm:w-72 md:h-[400px] md:w-[400px] lg:h-[420px] lg:w-[420px]' }),
        h('div', { className: 'absolute h-60 w-60 rounded-full border-[3px] border-sky-400/30 border-t-cyan-200 border-r-sky-300/80 shadow-[0_0_50px_rgba(56,189,248,0.65)] sm:h-72 sm:w-72 md:h-[400px] md:w-[400px] lg:h-[420px] lg:w-[420px] ' + (rolling ? 'animate-[spin_0.75s_linear_infinite]' : 'animate-[spin_5s_linear_infinite]') }),
        h('div', { className: 'absolute h-44 w-44 rounded-full border-2 border-blue-400/25 border-b-cyan-200 border-l-sky-300/80 shadow-[0_0_35px_rgba(56,189,248,0.55)] sm:h-52 sm:w-52 md:h-[280px] md:w-[280px] lg:h-[300px] lg:w-[300px] ' + (rolling ? 'animate-[spin_0.55s_linear_infinite_reverse]' : 'animate-[spin_3.5s_linear_infinite_reverse]') }))),
    rolling && h('div', { className: 'pointer-events-none absolute inset-0 z-10 flex items-center justify-center' },
      h('div', { className: 'h-48 w-64 animate-pulse rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.45)_0%,rgba(250,204,21,0.2)_45%,transparent_72%)] blur-xl' }),
      [
        ['-left-14 bottom-12 text-cyan-200', '0s'],
        ['left-16 bottom-10 text-yellow-300', '0.25s'],
        ['-left-4 bottom-8 text-sky-300', '0.5s'],
        ['left-4 bottom-14 text-amber-200', '0.75s'],
      ].map(([cls, delay], i) => h('span', { key: i, style: { animationDelay: delay }, className: 'animate-sparkle relative text-lg drop-shadow-[0_0_8px_currentColor] ' + cls }, '✦'))),
    h('div', { className: 'relative z-10 flex translate-y-3 items-center justify-center gap-4 sm:gap-5 md:translate-y-4 md:gap-6 ' + (rolling ? 'drop-shadow-[0_0_28px_rgba(56,189,248,0.9)]' : 'animate-float') },
      h('div', { className: 'flex items-center gap-4 sm:gap-5 md:gap-6', style: innerScaleStyle(adj) },
        h('div', { className: rolling ? '' : '-rotate-6 transition-transform' }, h(Die, { v: dice[0], rolling, ...big })),
        h('div', { className: rolling ? '' : 'rotate-6 transition-transform' }, h(Die, { v: dice[1], rolling, ...big })))),
    result && h('div', { className: 'animate-pop pointer-events-none absolute z-20 flex flex-col items-center px-10 py-6 text-center bg-[radial-gradient(ellipse_at_center,rgba(3,7,24,0.82)_0%,rgba(3,7,24,0)_72%)]' },
      h('div', { className: 'text-4xl font-black italic tracking-wide drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)] md:text-5xl ' + sumColor(result.sum) }, result.sum + ' • ' + result.name),
      result.bet > 0 && h('div', { className: 'mt-1 flex items-center justify-center gap-2 font-black tracking-wide ' + (result.win ? 'text-xl text-emerald-300 drop-shadow-[0_0_16px_rgba(52,211,153,0.9)] md:text-2xl' : 'text-base text-rose-400 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] md:text-lg') }, result.win ? h(TrophyIcon, { className: 'h-6 w-6 text-yellow-300' }) : null, result.win ? 'YOU WON ' + fmt(result.win) : 'Better luck next time')))
}
