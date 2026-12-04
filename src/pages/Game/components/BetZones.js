import React from 'react'
import { ZONES } from '@/constants/game'
import { LockIcon } from '@/components/Icons'
import { useGameContext } from '@/context/GameContext'
import { zoneOf } from '@/utils/game'
import { useBoxAdjust, boxWrapStyle, innerScaleStyle } from '@/utils/layoutAdjust'
import img7Down from '@/assets/images/7Down.svg'
import imgLucky7 from '@/assets/images/Lucky7.svg'
import img7Up from '@/assets/images/7UP.svg'
const h = React.createElement

const ZONE_IMAGES = { down: img7Down, lucky: imgLucky7, up: img7Up }

export default function BetZones() {
  const { pending, locked, canBet, addBet, result } = useGameContext()
  const adj = useBoxAdjust('zones')
  const winZone = result ? zoneOf(result.sum) : null
  return h('div', { className: 'grid w-full max-w-[760px] grid-cols-3 items-end gap-3 md:gap-5', style: boxWrapStyle(adj) }, ZONES.map((z) => {
    const amt = pending[z.id] + locked[z.id]
    const isWin = winZone === z.id
    const stateCls = result ? (isWin ? 'scale-105 brightness-110 ring-4 ring-yellow-300/90 shadow-[0_0_40px_rgba(250,204,21,0.85)]' : 'scale-95 opacity-60') : (canBet ? 'hover:-translate-y-1 cursor-pointer' : 'cursor-default')
    return h('button', { key: z.id, onClick: () => addBet(z.id), className: 'relative flex items-center justify-center rounded-2xl transition duration-300 active:scale-95 ' + stateCls },
      h('img', { src: ZONE_IMAGES[z.id], alt: z.name, className: 'pointer-events-none h-auto w-full select-none rounded-2xl object-contain' }),
      h('div', { className: 'pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center pt-4 text-center md:pt-7', style: innerScaleStyle(adj) },
        h('div', { className: 'text-base font-black italic uppercase tracking-wider text-white drop-shadow-[0_3px_8px_rgba(0,0,0,0.9)] sm:text-2xl md:text-3xl' }, z.name),
        h('div', { className: 'text-sm font-extrabold tracking-wide text-white/95 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] sm:text-lg md:text-2xl' }, z.range),
        h('div', { className: 'text-[10px] font-bold uppercase tracking-widest text-white/85 drop-shadow md:text-xs' }, z.mult + 'x payout')),
      amt > 0 && h('span', { className: 'absolute -bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full border border-white/40 bg-black/85 px-3 py-0.5 text-sm font-extrabold text-yellow-300 shadow-lg' }, '₹' + amt, locked[z.id] ? h(LockIcon, { className: 'h-3.5 w-3.5 text-amber-300' }) : null))
  }))
}
