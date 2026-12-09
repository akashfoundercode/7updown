import React, { useState, useEffect } from 'react'
import Die3DScene from '@/components/Die/Die3DScene'
import CelebrationCanvas from '@/components/CelebrationCanvas'
import { TrophyIcon } from '@/components/Icons'
import { useGameContext } from '@/context/GameContext'
import { fmt } from '@/utils/format'
import { sumColor } from '@/utils/game'
import { useBoxAdjust, boxWrapStyle, innerScaleStyle } from '@/utils/layoutAdjust'
const h = React.createElement
const DEF_LG = { x: -16, y: 69, size: 164, tilt: 16 }
const DEF_MD = { x: -34, y: -7, size: 111, tilt: 15 }
const DEF_SM = { x: -34, y: -7, size: 111, tilt: 15 }

function getRingKey() {
  const w = typeof window !== 'undefined' ? window.innerWidth : 1280
  return w < 768 ? 'ringAdjust_sm' : w < 1024 ? 'ringAdjust_md' : 'ringAdjust_lg'
}

function getRing() {
  const w = typeof window !== 'undefined' ? window.innerWidth : 1280
  const base = w < 768 ? DEF_SM : w < 1024 ? DEF_MD : DEF_LG
  try { return { ...base, ...JSON.parse(localStorage.getItem(getRingKey()) || '{}') } } catch { return base }
}

const GOLD_DOTS = [...Array(24)].map((_, i) => i * 15)

export default function DiceArena() {
  const { dice, phase, timer, betClosed, socketConnected, result } = useGameContext()
  const rolling = phase === 'roll'
  const celebrate = result && (result.bet === 0 || result.win > 0)
  const [ring, setRing] = useState(getRing)
  useEffect(() => {
    const sync = () => setRing(getRing())
    window.addEventListener('ringAdjust', sync)
    window.addEventListener('storage', sync)
    window.addEventListener('resize', sync)
    return () => {
      window.removeEventListener('ringAdjust', sync)
      window.removeEventListener('storage', sync)
      window.removeEventListener('resize', sync)
    }
  }, [])
  const adj = useBoxAdjust('dice')
  const betLeft = socketConnected ? timer : Math.max(0, timer - 5)
  const statusText = rolling
    ? 'ROLLING DICE...'
    : betClosed
      ? `BETS CLOSED • ROLLING IN ${timer}s`
      : betLeft >= 18
        ? 'NEW ROUND • PLACE YOUR BETS'
        : `PLACE YOUR BETS • ${betLeft}s`
  const statusCls = rolling
    ? 'border-amber-300/75 from-[#1b1536]/95 via-[#2e1f47]/95 to-[#1b1536]/95 text-amber-200 shadow-[0_0_26px_rgba(251,191,36,0.4),inset_0_1px_1px_rgba(255,255,255,0.25)]'
    : betClosed
      ? 'animate-pulse border-rose-400/85 from-[#3b0718]/95 via-[#680b26]/95 to-[#3b0718]/95 text-rose-200 shadow-[0_0_28px_rgba(244,63,94,0.55),inset_0_1px_1px_rgba(255,255,255,0.2)]'
      : betLeft >= 18
        ? 'border-emerald-300/75 from-[#072436]/95 via-[#0b3b4e]/95 to-[#072436]/95 text-emerald-200 shadow-[0_0_26px_rgba(52,211,153,0.4),inset_0_1px_1px_rgba(255,255,255,0.25)]'
        : 'border-sky-300/60 from-[#07143a]/95 via-[#0e266b]/95 to-[#07143a]/95 text-sky-100 shadow-[0_0_22px_rgba(56,189,248,0.3),inset_0_1px_1px_rgba(255,255,255,0.22)]'
  const dotCls = rolling ? 'bg-amber-300' : betClosed ? 'bg-rose-400' : betLeft >= 18 ? 'bg-emerald-400' : 'bg-sky-300'

  return h('div', { className: 'relative flex h-[92px] w-full items-center justify-center sm:h-[100px] md:h-[160px] lg:h-[270px]', style: boxWrapStyle(adj) },
    !result && h('div', { className: 'pointer-events-none absolute -top-6 z-30 flex max-w-[92vw] items-center gap-1.5 rounded-full border bg-gradient-to-r px-3 py-0.5 text-[8px] font-black uppercase tracking-[0.14em] backdrop-blur-md transition sm:-top-7 sm:px-4 sm:text-[9px] md:-top-10 md:gap-2.5 md:px-5 md:py-1 md:text-xs lg:-top-16 lg:px-6 lg:py-1.5 lg:text-sm lg:tracking-[0.22em] ' + statusCls },
      h('span', { className: 'h-1.5 w-1.5 shrink-0 rounded-full shadow-[0_0_8px_currentColor] md:h-2 md:w-2 ' + dotCls }),
      h('span', { className: 'truncate' }, statusText)),
    h('div', { className: 'pointer-events-none absolute inset-0 z-10 flex translate-y-[13%] items-center justify-center' },
      h('div', { className: 'flex items-center justify-center', style: { transform: `translate(${ring.x}px, ${ring.y}px) scale(${ring.size / 100})` } },
        h('div', { className: 'relative flex items-center justify-center', style: { transform: `scaleY(${ring.tilt / 100})` } },
        h('div', { className: 'h-44 w-44 rounded-full blur-xl sm:h-48 sm:w-48 md:h-64 md:w-64 lg:h-[430px] lg:w-[430px] ' + (rolling ? 'bg-cyan-400/35' : 'bg-sky-500/20') }),
        h('div', { className: 'absolute h-48 w-48 rounded-full border-[2.5px] border-amber-300/80 shadow-[0_0_36px_rgba(251,191,36,0.9),inset_0_0_18px_rgba(251,191,36,0.45)] sm:h-52 sm:w-52 md:h-[290px] md:w-[290px] lg:h-[440px] lg:w-[440px] lg:border-[3px] ' + (rolling ? 'animate-[spin_2.2s_linear_infinite]' : 'animate-[spin_6s_linear_infinite]') },
          GOLD_DOTS.map((deg) => h('span', { key: deg, style: { transform: `rotate(${deg}deg)` }, className: 'absolute inset-0 flex justify-center' },
            h('span', { className: '-mt-1 h-1.5 w-1.5 rounded-full bg-yellow-200 shadow-[0_0_14px_#fde047,0_0_6px_#ffffff] md:h-2 md:w-2 lg:-mt-1.5 lg:h-2.5 lg:w-2.5' })))),
        h('svg', { viewBox: '0 0 200 200', className: 'absolute h-40 w-40 sm:h-44 sm:w-44 md:h-[235px] md:w-[235px] lg:h-[350px] lg:w-[350px] ' + (rolling ? 'animate-[spin_1.6s_linear_infinite]' : 'animate-[spin_3.2s_linear_infinite]') },
          h('circle', { cx: 100, cy: 100, r: 92, fill: 'none', stroke: '#38bdf8', strokeWidth: 3.5, strokeDasharray: '65 25 35 20', strokeLinecap: 'round', opacity: 0.9 }),
          h('circle', { cx: 100, cy: 100, r: 80, fill: 'none', stroke: '#bae6fd', strokeWidth: 2.2, strokeDasharray: '48 30 24 22', strokeLinecap: 'round', opacity: 0.95 }),
          h('circle', { cx: 100, cy: 100, r: 66, fill: 'none', stroke: '#0ea5e9', strokeWidth: 3, strokeDasharray: '50 28 18 24', strokeLinecap: 'round', opacity: 0.85 })),
        h('svg', { viewBox: '0 0 200 200', className: 'absolute h-36 w-36 sm:h-40 sm:w-40 md:h-[215px] md:w-[215px] lg:h-[320px] lg:w-[320px] ' + (rolling ? 'animate-[spin_2s_linear_infinite_reverse]' : 'animate-[spin_4s_linear_infinite_reverse]') },
          h('circle', { cx: 100, cy: 100, r: 88, fill: 'none', stroke: '#e0f2fe', strokeWidth: 2, strokeDasharray: '30 55 18 45', strokeLinecap: 'round', opacity: 0.9 }))))),
    celebrate && h('div', { className: 'animate-impact pointer-events-none fixed inset-0 z-[12] bg-[radial-gradient(circle_at_50%_40%,rgba(56,189,248,0.22)_0%,rgba(250,204,21,0.16)_35%,transparent_70%)]' }),
    celebrate && h(CelebrationCanvas, { roundId: result.id, layer: 'back' }),
    celebrate && h(CelebrationCanvas, { roundId: result.id, layer: 'front' }),
    celebrate && h('div', { className: 'pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden' },
      h('div', { className: 'animate-impact h-40 w-80 translate-y-12 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(254,240,138,0.95)_0%,rgba(56,189,248,0.65)_45%,transparent_75%)] blur-md' }),
      h('div', { className: 'animate-shockring absolute h-28 w-64 translate-y-12 rounded-full border-2 border-yellow-300/80 shadow-[0_0_25px_rgba(250,204,21,0.85)]' }),
      h('div', { className: 'h-48 w-80 animate-pulse rounded-full bg-[radial-gradient(ellipse_at_center,rgba(250,204,21,0.2)_0%,rgba(56,189,248,0.18)_50%,transparent_75%)] blur-xl' })),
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
    h('div', { className: 'relative z-20 flex h-full w-full max-w-[440px] -translate-y-2 scale-[0.64] items-center justify-center sm:-translate-y-1.5 sm:scale-[0.7] md:translate-y-1 md:scale-[0.85] lg:translate-y-3 lg:scale-100', style: innerScaleStyle(adj) },
      h(Die3DScene, { dice, phase, timer })),
    h('div', { className: 'pointer-events-none absolute inset-0 z-[25] flex translate-y-[13%] items-center justify-center [clip-path:inset(54%_0_0_0)]' },
      h('div', { className: 'flex items-center justify-center', style: { transform: `translate(${ring.x}px, ${ring.y}px) scale(${ring.size / 100})` } },
        h('div', { className: 'relative flex items-center justify-center', style: { transform: `scaleY(${ring.tilt / 100})` } },
          h('svg', { viewBox: '0 0 200 200', className: 'h-40 w-40 sm:h-44 sm:w-44 md:h-[235px] md:w-[235px] lg:h-[350px] lg:w-[350px] ' + (rolling ? 'animate-[spin_1.6s_linear_infinite]' : 'animate-[spin_3.2s_linear_infinite]') },
            h('circle', { cx: 100, cy: 100, r: 86, fill: 'none', stroke: '#7dd3fc', strokeWidth: 2.5, strokeDasharray: '40 45 20 35', strokeLinecap: 'round', opacity: 0.9 }))))),
    result && h('div', { className: 'animate-winnerReveal pointer-events-none absolute -top-9 z-30 flex flex-col items-center text-center md:-top-12 lg:-top-16' },
      h('div', { className: 'animate-impact absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(253,224,71,0.65)_0%,rgba(56,189,248,0.4)_45%,transparent_72%)] blur-xl' }),
      h('span', { className: 'relative text-[8px] font-black uppercase tracking-[0.3em] text-sky-200 drop-shadow-[0_2px_10px_rgba(56,189,248,0.95)] lg:text-[10px] lg:tracking-[0.38em]' }, 'WINNER'),
      h('div', { className: 'relative flex items-center gap-2 lg:gap-3' },
        h('span', { className: 'animate-pulse text-xs text-yellow-300 drop-shadow-[0_0_12px_#fde047] lg:text-base' }, '✦'),
        h('span', { className: 'bg-gradient-to-b from-white via-yellow-200 to-amber-500 bg-clip-text text-3xl font-black italic leading-none tracking-tight text-transparent drop-shadow-[0_0_24px_rgba(250,204,21,0.95)] md:text-4xl lg:text-6xl' }, result.sum),
        h('span', { className: 'animate-pulse text-xs text-yellow-300 drop-shadow-[0_0_12px_#fde047] lg:text-base' }, '✦')),
      h('div', { className: 'relative mt-0.5 text-[10px] font-black uppercase tracking-[0.2em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] lg:text-sm lg:tracking-[0.25em] ' + sumColor(result.sum) }, result.name),
      result.bet > 0 && h('div', { className: 'relative mt-0.5 flex items-center justify-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider shadow-lg lg:mt-1 lg:gap-1.5 lg:px-3.5 lg:text-base ' + (result.win ? 'border-emerald-300/80 bg-emerald-600/90 text-white shadow-[0_0_20px_rgba(52,211,153,0.85)]' : 'border-rose-300/75 bg-rose-600/90 text-white shadow-[0_0_16px_rgba(244,63,94,0.75)]') },
        result.win ? h(TrophyIcon, { className: 'h-4 w-4 text-yellow-300' }) : null,
        result.win ? 'YOU WIN • +' + fmt(result.win) : 'YOU LOSE • -' + fmt(result.bet))))
}
