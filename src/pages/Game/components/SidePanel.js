import React from 'react'
import { ROUND_TIME } from '@/constants/game'
import { ChartIcon, ClockIcon } from '@/components/Icons'
import { useGameContext } from '@/context/GameContext'
import { zoneOf } from '@/utils/game'
import { useBoxAdjust, boxWrapStyle, innerScaleStyle } from '@/utils/layoutAdjust'
import trendBg from '@/assets/images/gametrendbg.svg'
import nextRoundBg from '@/assets/images/nextroundbg.svg'
const h = React.createElement
const DASH = 2 * Math.PI * 24
const ROWS = [
  ['7 Down', 'down', 'bg-gradient-to-br from-sky-300 to-blue-700 shadow-[0_0_10px_rgba(56,189,248,0.6)]', 'text-sky-300'],
  ['7', 'lucky', 'bg-gradient-to-br from-yellow-200 to-amber-600 shadow-[0_0_10px_rgba(250,204,21,0.6)]', 'text-yellow-300'],
  ['7 Up', 'up', 'bg-gradient-to-br from-green-300 to-green-700 shadow-[0_0_10px_rgba(74,222,128,0.6)]', 'text-green-300'],
]
const Y = { down: 70, lucky: 42, up: 14 }
const FILL = { down: '#38bdf8', lucky: '#facc15', up: '#4ade80' }

export default function SidePanel() {
  const { history, timer, phase } = useGameContext()
  const recent = history.slice(0, 25)
  const pct = (z) => Math.round((recent.filter(([a, b]) => zoneOf(a + b) === z).length / recent.length) * 100)
  const pts = history.slice(0, 10).reverse().map(([a, b], i) => ({ x: 8 + i * 17, z: zoneOf(a + b) }))
  const offset = DASH * (1 - (phase === 'bet' ? timer / ROUND_TIME : 0))
  const tAdj = useBoxAdjust('trend')
  const nAdj = useBoxAdjust('timer')
  return h('div', { className: 'order-3 flex flex-col gap-3' },
    h('div', { className: 'relative flex flex-col overflow-hidden rounded-2xl lg:aspect-[1968/2154]', style: boxWrapStyle(tAdj) },
      h('img', { src: trendBg, alt: '', 'aria-hidden': true, className: 'pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-fill' }),
      h('div', { className: 'relative z-10 flex flex-1 flex-col justify-between gap-2', style: innerScaleStyle(tAdj) },
        h('div', { className: 'flex items-center gap-2 border-b border-sky-400/20 pb-2 text-sm font-extrabold uppercase tracking-wider text-white' }, h(ChartIcon, { className: 'h-4 w-4 text-amber-400' }), 'Game Trend'),
        h('div', { className: 'flex flex-col gap-1.5' }, ROWS.map(([n, id, bg, tc]) => h('div', { key: id, className: 'flex items-center justify-between rounded-lg border border-sky-400/15 bg-[#071542]/70 px-3 py-1.5 shadow-inner' },
          h('div', { className: 'flex items-center gap-2.5 text-xs font-bold ' + tc }, h('span', { className: 'h-3.5 w-3.5 rounded-full ' + bg }), n),
          h('span', { className: 'text-sm font-extrabold tabular-nums text-white' }, pct(id) + '%')))),
        h('div', { className: 'rounded-xl border border-sky-400/15 bg-[#050f33]/75 p-2 shadow-inner' },
          h('svg', { viewBox: '0 0 160 84', className: 'h-20 w-full' },
            [14, 42, 70].map((y) => h('line', { key: 'h' + y, x1: 0, y1: y, x2: 160, y2: y, stroke: 'rgba(148,163,184,0.16)', strokeWidth: 1 })),
            [8, 42, 76, 110, 144].map((x) => h('line', { key: 'v' + x, x1: x, y1: 4, x2: x, y2: 80, stroke: 'rgba(148,163,184,0.12)', strokeWidth: 1 })),
            h('polyline', { fill: 'none', stroke: '#facc15', strokeWidth: 2.2, points: pts.map((p) => p.x + ',' + Y[p.z]).join(' ') }),
            pts.map((p, i) => h('circle', { key: i, cx: p.x, cy: Y[p.z], r: 3.5, fill: FILL[p.z] })))))),
    h('div', { className: 'relative flex items-center overflow-hidden rounded-2xl lg:aspect-[1760/836]', style: boxWrapStyle(nAdj) },
      h('img', { src: nextRoundBg, alt: '', 'aria-hidden': true, className: 'pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-fill' }),
      h('div', { className: 'relative z-10 flex w-full items-center justify-between', style: innerScaleStyle(nAdj) },
        h('div', null, h('div', { className: 'flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-200' }, h(ClockIcon, { className: 'h-4 w-4 text-sky-300' }), 'Next Round In'), h('div', { className: 'mt-1 text-4xl font-black tabular-nums text-yellow-400 drop-shadow-[0_0_14px_rgba(250,204,21,0.55)] md:text-5xl' }, phase === 'bet' ? timer : '--')),
        h('svg', { viewBox: '0 0 60 60', className: 'h-16 w-16 -rotate-90 drop-shadow-[0_0_10px_rgba(34,197,94,0.5)]' },
          h('circle', { cx: 30, cy: 30, r: 24, fill: 'none', stroke: '#14306e', strokeWidth: 6.5 }),
          h('circle', { cx: 30, cy: 30, r: 24, fill: 'none', stroke: '#22c55e', strokeWidth: 6.5, strokeLinecap: 'round', strokeDasharray: DASH, strokeDashoffset: offset, style: { transition: 'stroke-dashoffset 1s linear' } })))))
}
