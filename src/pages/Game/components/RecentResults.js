import React from 'react'
import { ChartIcon, RefreshIcon } from '@/components/Icons'
import { useGameContext } from '@/context/GameContext'
import { sumColor } from '@/utils/game'
import { useBoxAdjust, boxWrapStyle, innerScaleStyle } from '@/utils/layoutAdjust'
import latestBg from '@/assets/images/latest resultbg.svg'
import d1 from '@/assets/dice/one.svg'
import d2 from '@/assets/dice/two.svg'
import d3 from '@/assets/dice/three_red.svg'
import d4 from '@/assets/dice/four.svg'
import d5 from '@/assets/dice/five.svg'
import d6 from '@/assets/dice/six_red.svg'
const h = React.createElement
const DICE_IMGS = { 1: d1, 2: d2, 3: d3, 4: d4, 5: d5, 6: d6 }

export default function RecentResults() {
  const { history } = useGameContext()
  const adj = useBoxAdjust('recent')
  return h('div', { className: 'relative order-2 flex w-full flex-col overflow-hidden rounded-2xl lg:order-1 lg:aspect-[1968/2952]', style: boxWrapStyle(adj) },
    h('img', { src: latestBg, alt: '', 'aria-hidden': true, className: 'pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-fill' }),
    h('div', { className: 'relative z-10 flex flex-1 flex-col justify-between', style: innerScaleStyle(adj) },
      h('div', { className: 'mb-2 flex items-center justify-between border-b border-sky-400/20 pb-2' },
        h('span', { className: 'flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-white' }, h(ChartIcon, { className: 'h-4 w-4 text-amber-400' }), 'Recent Results'),
        h('span', { className: 'rounded-full bg-sky-400/10 p-1 text-sky-300' }, h(RefreshIcon, { className: 'h-3.5 w-3.5' }))),
      h('div', { className: 'flex flex-1 flex-col justify-between gap-1.5' }, history.slice(0, 8).map(([a, b], i) =>
        h('div', { key: i, className: 'flex items-center justify-between rounded-xl border border-sky-400/15 bg-[#071542]/75 px-3 py-1 shadow-inner' },
          h('div', { className: 'flex gap-2' },
            h('img', { src: DICE_IMGS[a], alt: String(a), className: 'h-7 w-7 rounded-md object-contain shadow' }),
            h('img', { src: DICE_IMGS[b], alt: String(b), className: 'h-7 w-7 rounded-md object-contain shadow' })),
          h('span', { className: 'w-8 text-center text-xl font-black tabular-nums drop-shadow ' + sumColor(a + b) }, a + b))))))
}
