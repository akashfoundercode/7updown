import React from 'react'
import RecentResults from './components/RecentResults'
import DiceArena from './components/DiceArena'
import BetZones from './components/BetZones'
import SidePanel from './components/SidePanel'
import BetBar from './components/BetBar'
const h = React.createElement

export default function Game() {
  return h('div', { className: 'flex min-h-0 flex-1 flex-col justify-between gap-1 lg:gap-1.5' },
    h('div', { className: 'grid min-h-0 flex-1 grid-cols-[170px_1fr_185px] items-center gap-1.5 md:grid-cols-[225px_1fr_235px] md:gap-3 lg:grid-cols-[285px_1fr_295px] lg:gap-4 xl:grid-cols-[310px_1fr_320px]' },
      h(RecentResults),
      h('div', { className: 'order-2 flex h-full min-h-0 flex-col items-center justify-between pt-6 md:pt-8 lg:justify-start lg:pt-0' },
        h('div', { className: 'w-full lg:my-auto' }, h(DiceArena)),
        h(BetZones)),
      h(SidePanel)),
    h(BetBar))
}
