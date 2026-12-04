import React from 'react'
import RecentResults from './components/RecentResults'
import DiceArena from './components/DiceArena'
import BetZones from './components/BetZones'
import SidePanel from './components/SidePanel'
import BetBar from './components/BetBar'
const h = React.createElement

export default function Game() {
  return h('div', { className: 'flex flex-1 flex-col justify-between gap-1.5' },
    h('div', { className: 'grid flex-1 items-center gap-4 lg:grid-cols-[300px_1fr_310px]' },
      h(RecentResults),
      h('div', { className: 'order-1 flex flex-col items-center self-stretch lg:order-2' },
        h('div', { className: 'my-auto w-full' }, h(DiceArena)),
        h(BetZones)),
      h(SidePanel)),
    h(BetBar))
}
