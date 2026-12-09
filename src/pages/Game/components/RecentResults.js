import React from 'react'
import { ChartIcon, RefreshIcon } from '@/components/Icons'
import { useGameContext } from '@/context/GameContext'
import { sumColor } from '@/utils/game'
import { useBoxAdjust, boxWrapStyle, innerScaleStyle } from '@/utils/layoutAdjust'
import latestBg from '@/assets/images/latest resultbg.svg'
import d1 from '@/assets/dice/1.png'
import d2 from '@/assets/dice/2.png'
import d3 from '@/assets/dice/3.png'
import d4 from '@/assets/dice/4.png'
import d5 from '@/assets/dice/5.png'
import d6 from '@/assets/dice/6.png'
const h = React.createElement
const DICE_IMGS = { 1: d1, 2: d2, 3: d3, 4: d4, 5: d5, 6: d6 }

export default function RecentResults() {
  const { history } = useGameContext()
  const adj = useBoxAdjust('recent')
  return h('div', { className: 'relative order-1 flex w-full flex-col overflow-hidden rounded-2xl aspect-[1968/2952] lg:h-auto', style: boxWrapStyle(adj) },
    h('img', { src: latestBg, alt: '', 'aria-hidden': true, className: 'pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-fill' }),
    h('div', { className: 'relative z-10 flex min-h-0 w-full flex-1 flex-col justify-between', style: innerScaleStyle(adj) },
      h('div', { className: 'mb-1 flex items-center justify-between border-b border-sky-400/20 pb-0.5 lg:mb-2 lg:pb-2' },
        h('span', { className: 'flex items-center gap-1 text-[8px] font-extrabold uppercase tracking-wider text-white md:text-[11px] lg:gap-2 lg:text-sm' }, h(ChartIcon, { className: 'h-2.5 w-2.5 text-amber-400 md:h-3.5 md:w-3.5 lg:h-4 lg:w-4' }), 'Recent Results'),
        h('span', { className: 'rounded-full bg-sky-400/10 p-0.5 text-sky-300 lg:p-1' }, h(RefreshIcon, { className: 'h-2.5 w-2.5 lg:h-3.5 lg:w-3.5' }))),
      h('div', { className: 'flex min-h-0 flex-1 flex-col justify-between gap-0.5 lg:gap-1.5' }, history.slice(0, 8).map(([a, b], i) =>
        h('div', { key: i, className: 'items-center justify-between rounded-md border border-sky-400/15 bg-[#071542]/75 px-1.5 py-0.5 shadow-inner lg:rounded-xl lg:px-3 lg:py-1 ' + (i >= 5 ? 'hidden lg:flex' : 'flex') },
          h('div', { className: 'flex gap-1 lg:gap-2' },
            h('img', { src: DICE_IMGS[a], alt: String(a), className: 'h-3.5 w-3.5 rounded object-contain shadow md:h-5 md:w-5 lg:h-7 lg:w-7 lg:rounded-md' }),
            h('img', { src: DICE_IMGS[b], alt: String(b), className: 'h-3.5 w-3.5 rounded object-contain shadow md:h-5 md:w-5 lg:h-7 lg:w-7 lg:rounded-md' })),
          h('span', { className: 'w-4 text-center text-[11px] font-black tabular-nums drop-shadow md:w-6 md:text-sm lg:w-8 lg:text-xl ' + sumColor(a + b) }, a + b))))))
}
