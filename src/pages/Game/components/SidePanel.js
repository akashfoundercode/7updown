import React from 'react'
import { ROUND_TIME } from '@/constants/game'
import { ChartIcon, ClockIcon } from '@/components/Icons'
import { useGameContext } from '@/context/GameContext'
import { zoneOf } from '@/utils/game'
import { useBoxAdjust, boxWrapStyle, innerScaleStyle } from '@/utils/layoutAdjust'
import trendBg from '@/assets/images/gametrendbg.svg'
import nextRoundBg from '@/assets/images/nextroundbg.svg'
const h = React.createElement
const DASH = 2 * Math.PI * 30
const TICKS = [...Array(24)].map((_, i) => i * 15)
const ROWS = [
  ['7 Down', 'down', 'bg-gradient-to-br from-sky-300 to-blue-700 shadow-[0_0_10px_rgba(56,189,248,0.6)]', 'text-sky-300'],
  ['7', 'lucky', 'bg-gradient-to-br from-yellow-200 to-amber-600 shadow-[0_0_10px_rgba(250,204,21,0.6)]', 'text-yellow-300'],
  ['7 Up', 'up', 'bg-gradient-to-br from-green-300 to-green-700 shadow-[0_0_10px_rgba(74,222,128,0.6)]', 'text-green-300'],
]
const Y = { down: 76, lucky: 46, up: 16 }
const FILL = { down: '#38bdf8', lucky: '#facc15', up: '#4ade80' }

function smoothPath(points) {
  if (!points.length) return ''
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`
  let d = `M ${points[0].x} ${points[0].y}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i]
    const p1 = points[i + 1]
    const mx = (p0.x + p1.x) / 2
    d += ` C ${mx} ${p0.y}, ${mx} ${p1.y}, ${p1.x} ${p1.y}`
  }
  return d
}

const PCT_KEY = { down: 'seven_down', lucky: 'seven_lucky', up: 'seven_up' }

export default function SidePanel() {
  const { history, timer, timerMax, betClosed, percentages, roundNo, activePlayers, phase } = useGameContext()
  const recent = history.slice(0, 25)
  const pct = (z) => percentages && percentages[PCT_KEY[z]] != null
    ? Math.round(Number(percentages[PCT_KEY[z]]))
    : Math.round((recent.filter(([a, b]) => zoneOf(a + b) === z).length / recent.length) * 100)
  const pts = history.slice(0, 10).reverse().map(([a, b], i, arr) => ({
    x: arr.length > 1 ? 34 + (i * 172) / (arr.length - 1) : 120,
    y: Y[zoneOf(a + b)],
    z: zoneOf(a + b),
    sum: a + b,
  }))
  const lineD = smoothPath(pts)
  const areaD = pts.length ? `${lineD} L ${pts[pts.length - 1].x} 88 L ${pts[0].x} 88 Z` : ''
  const offset = DASH * (1 - (phase === 'bet' ? timer / (timerMax || ROUND_TIME) : 0))
  const tAdj = useBoxAdjust('trend')
  const nAdj = useBoxAdjust('timer')
  const isClosed = phase === 'bet' && betClosed
  return h('div', { className: 'order-3 flex h-full min-h-0 flex-col gap-1.5 lg:h-auto lg:gap-3' },
    h('div', { className: 'relative flex flex-col overflow-hidden rounded-2xl aspect-[1968/2154]', style: boxWrapStyle(tAdj) },
      h('img', { src: trendBg, alt: '', 'aria-hidden': true, className: 'pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-fill' }),
      h('div', { className: 'relative z-10 -mt-2 flex min-h-0 flex-1 flex-col justify-start gap-1 lg:mt-0 lg:justify-between lg:gap-2', style: innerScaleStyle(tAdj) },
        h('div', { className: 'flex items-center justify-between border-b border-sky-400/20 pb-0.5 lg:pb-2' },
          h('div', { className: 'flex items-center gap-1 text-[9px] font-extrabold uppercase tracking-wider text-white md:text-xs lg:gap-2 lg:text-sm' }, h(ChartIcon, { className: 'h-3 w-3 text-amber-400 lg:h-4 lg:w-4' }), 'Game Trend'),
          activePlayers > 0 && h('span', { className: 'rounded-full border border-emerald-400/35 bg-emerald-500/15 px-1.5 py-0.5 text-[8px] font-bold text-emerald-300 lg:px-2 lg:text-[10px]' }, `${activePlayers} Live`)),
        h('div', { className: 'flex flex-col gap-0.5 lg:gap-1.5' }, ROWS.map(([n, id, bg, tc]) => h('div', { key: id, className: 'flex items-center justify-between rounded-md border border-sky-400/15 bg-[#071542]/70 px-1.5 py-0.5 shadow-inner lg:rounded-lg lg:px-3 lg:py-1.5' },
          h('div', { className: 'flex items-center gap-1 text-[9px] font-bold lg:gap-2.5 lg:text-xs ' + tc }, h('span', { className: 'h-2 w-2 rounded-full lg:h-3.5 lg:w-3.5 ' + bg }), n),
          h('span', { className: 'text-[10px] font-extrabold tabular-nums text-white lg:text-sm' }, pct(id) + '%')))),
        h('div', { className: 'hidden rounded-xl border border-sky-400/20 bg-[#040d2e]/85 p-2 shadow-inner md:block lg:p-2.5' },
          h('div', { className: 'mb-1 flex items-center justify-between text-[9px] font-bold uppercase tracking-wider text-slate-400 lg:text-[10px]' },
            h('span', null, 'Last 10 Rounds'),
            h('span', { className: 'text-sky-300/80' }, 'Old → New')),
          h('svg', { viewBox: '0 0 220 94', className: 'h-12 w-full overflow-visible lg:h-24' },
            h('defs', null,
              h('linearGradient', { id: 'trendAreaGrad', x1: '0', y1: '0', x2: '0', y2: '1' },
                h('stop', { offset: '0%', stopColor: '#facc15', stopOpacity: 0.28 }),
                h('stop', { offset: '60%', stopColor: '#38bdf8', stopOpacity: 0.1 }),
                h('stop', { offset: '100%', stopColor: '#050f33', stopOpacity: 0 })),
              h('linearGradient', { id: 'trendLineGrad', x1: '0', y1: '0', x2: '1', y2: '0' },
                h('stop', { offset: '0%', stopColor: '#38bdf8' }),
                h('stop', { offset: '55%', stopColor: '#fde047' }),
                h('stop', { offset: '100%', stopColor: '#4ade80' }))),
            [['7U', 16, '#4ade80'], ['7', 46, '#facc15'], ['7D', 76, '#38bdf8']].map(([lbl, y, col]) =>
              h('g', { key: lbl },
                h('text', { x: 2, y: y + 3, fill: col, fontSize: 8.5, fontWeight: 800, opacity: 0.9 }, lbl),
                h('line', { x1: 24, y1: y, x2: 214, y2: y, stroke: col, strokeOpacity: 0.2, strokeWidth: 1, strokeDasharray: '3 3' }))),
            areaD && h('path', { d: areaD, fill: 'url(#trendAreaGrad)' }),
            lineD && h('path', { d: lineD, fill: 'none', stroke: 'url(#trendLineGrad)', strokeWidth: 2.5, strokeLinecap: 'round', style: { filter: 'drop-shadow(0 0 6px rgba(250,204,21,0.45))' } }),
            pts.map((p, i) => {
              const isLast = i === pts.length - 1
              return h('g', { key: i },
                isLast && h('circle', { cx: p.x, cy: p.y, r: 8, fill: FILL[p.z], opacity: 0.22 }),
                h('circle', { cx: p.x, cy: p.y, r: isLast ? 4.8 : 3.6, fill: FILL[p.z], stroke: '#040d2e', strokeWidth: 1.5 }),
                h('text', { x: p.x, y: p.y > 22 ? p.y - 7 : p.y + 13, textAnchor: 'middle', fill: isLast ? '#ffffff' : '#cbd5e1', fontSize: isLast ? 8.5 : 7, fontWeight: isLast ? 900 : 700 }, p.sum))
            }))))),
    h('div', { className: 'relative flex items-center overflow-hidden rounded-2xl aspect-[1760/836]', style: boxWrapStyle(nAdj) },
      h('img', { src: nextRoundBg, alt: '', 'aria-hidden': true, className: 'pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-fill' }),
      h('div', { className: 'relative z-10 flex w-full items-center justify-between gap-1 lg:gap-2', style: innerScaleStyle(nAdj) },
        h('div', { className: 'flex flex-col' },
          h('div', { className: 'inline-flex w-fit items-center gap-1 rounded-full border px-1.5 py-0.5 text-[7px] font-black uppercase tracking-[0.12em] lg:gap-1.5 lg:px-2.5 lg:text-[10px] lg:tracking-[0.18em] ' + (isClosed ? 'border-rose-400/50 bg-rose-500/20 text-rose-200' : phase === 'bet' ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200' : 'border-amber-400/40 bg-amber-500/15 text-amber-200') },
            h('span', { className: 'h-1.5 w-1.5 rounded-full shadow-[0_0_6px_currentColor] ' + (isClosed ? 'animate-ping bg-rose-400' : phase === 'bet' ? 'bg-emerald-400' : 'bg-amber-300') }),
            isClosed ? 'Bets Closed' : phase === 'bet' ? 'Next Round' : phase === 'roll' ? 'Rolling' : 'Result'),
          h('div', { className: 'mt-0.5 flex items-baseline gap-1 lg:mt-1' },
            h('span', { className: 'bg-gradient-to-b bg-clip-text text-xl font-black tabular-nums leading-none text-transparent md:text-2xl lg:text-5xl ' + (isClosed ? 'animate-pulse from-white via-rose-300 to-rose-500 drop-shadow-[0_0_18px_rgba(244,63,94,0.85)]' : 'from-white via-yellow-200 to-amber-500 drop-shadow-[0_0_16px_rgba(250,204,21,0.6)]') }, phase === 'bet' ? String(timer).padStart(2, '0') : '--'),
            phase === 'bet' && h('span', { className: 'text-[9px] font-extrabold uppercase tracking-wider lg:text-xs ' + (isClosed ? 'text-rose-300' : 'text-sky-300/80') }, 'sec')),
          h('div', { className: 'mt-0.5 hidden items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-slate-300/80 md:flex lg:mt-1 lg:gap-1.5 lg:text-[10px]' },
            h(ClockIcon, { className: 'h-3 w-3 ' + (isClosed ? 'text-rose-400' : 'text-sky-300') }),
            isClosed ? 'No more bets' : phase === 'bet' ? 'Place your bets' : 'Wait for next round',
            roundNo && h('span', { className: 'hidden text-sky-300/70 lg:inline' }, `• #${roundNo.slice(-4)}`))),
        h('div', { className: 'relative flex h-9 w-9 shrink-0 items-center justify-center md:h-12 md:w-12 lg:h-20 lg:w-20' },
          h('div', { className: 'absolute inset-1 rounded-full blur-md ' + (isClosed ? 'bg-rose-500/30' : 'bg-emerald-400/20') }),
          h('svg', { viewBox: '0 0 80 80', className: 'relative h-full w-full -rotate-90 ' + (isClosed ? 'drop-shadow-[0_0_12px_rgba(244,63,94,0.75)]' : 'drop-shadow-[0_0_12px_rgba(56,189,248,0.45)]') },
            h('defs', null,
              h('linearGradient', { id: 'timerOpenGrad', x1: '0', y1: '0', x2: '1', y2: '1' },
                h('stop', { offset: '0%', stopColor: '#38bdf8' }),
                h('stop', { offset: '55%', stopColor: '#4ade80' }),
                h('stop', { offset: '100%', stopColor: '#fde047' })),
              h('linearGradient', { id: 'timerClosedGrad', x1: '0', y1: '0', x2: '1', y2: '1' },
                h('stop', { offset: '0%', stopColor: '#fb7185' }),
                h('stop', { offset: '100%', stopColor: '#e11d48' }))),
            h('circle', { cx: 40, cy: 40, r: 36, fill: '#040c29', fillOpacity: 0.85, stroke: isClosed ? 'rgba(244,63,94,0.35)' : 'rgba(56,189,248,0.28)', strokeWidth: 1.2 }),
            TICKS.map((deg) => h('line', { key: deg, x1: 40, y1: 5, x2: 40, y2: deg % 90 === 0 ? 9 : 7.5, stroke: isClosed ? '#fda4af' : '#7dd3fc', strokeOpacity: deg % 90 === 0 ? 0.75 : 0.35, strokeWidth: deg % 90 === 0 ? 1.4 : 0.9, transform: `rotate(${deg} 40 40)` })),
            h('circle', { cx: 40, cy: 40, r: 30, fill: 'none', stroke: isClosed ? '#4c0519' : '#0f2557', strokeWidth: 5.5 }),
            h('circle', { cx: 40, cy: 40, r: 30, fill: 'none', stroke: isClosed ? 'url(#timerClosedGrad)' : 'url(#timerOpenGrad)', strokeWidth: 5.5, strokeLinecap: 'round', strokeDasharray: DASH, strokeDashoffset: offset, style: { transition: 'stroke-dashoffset 1s linear' } })),
          h('span', { className: 'pointer-events-none absolute text-sm font-black tabular-nums ' + (isClosed ? 'text-rose-300' : 'text-white') }, phase === 'bet' ? timer : '--')))))
}
