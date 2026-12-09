import React from 'react'
import { ZONES } from '@/constants/game'
import { LockIcon } from '@/components/Icons'
import { useGameContext } from '@/context/GameContext'
import { zoneOf } from '@/utils/game'
import { fmt } from '@/utils/format'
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
  return h('div', { className: 'grid w-full max-w-[260px] grid-cols-3 items-end gap-1.5 pb-1 sm:max-w-[295px] sm:gap-2 md:max-w-[440px] md:gap-3 lg:max-w-[760px] lg:gap-5 lg:pb-0', style: boxWrapStyle(adj) }, ZONES.map((z) => {
    const amt = pending[z.id] + locked[z.id]
    const isWin = winZone === z.id
    const hasLocked = locked[z.id] > 0
    const stateCls = result ? (isWin ? 'scale-105 brightness-115 drop-shadow-[0_0_24px_rgba(250,204,21,0.9)]' : 'scale-95 opacity-65') : (canBet ? 'hover:-translate-y-1 cursor-pointer active:scale-95' : 'cursor-not-allowed opacity-70')
    return h('button', { key: z.id, disabled: !canBet, onClick: () => addBet(z.id), className: 'relative flex items-center justify-center rounded-2xl transition duration-300 ' + stateCls },
      h('img', { src: ZONE_IMAGES[z.id], alt: z.name, className: 'pointer-events-none h-auto w-full select-none rounded-2xl object-contain' }),
      h('div', { className: 'pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center pt-2 text-center sm:pt-3 md:pt-5 lg:pt-7', style: innerScaleStyle(adj) },
        h('div', { className: 'text-[10px] font-black italic uppercase tracking-wider text-white drop-shadow-[0_3px_8px_rgba(0,0,0,0.9)] sm:text-xs md:text-lg lg:text-3xl' }, z.name),
        h('div', { className: 'text-[9px] font-extrabold tracking-wide text-white/95 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] sm:text-[11px] md:text-base lg:text-2xl' }, z.range),
        h('div', { className: 'text-[7px] font-bold uppercase tracking-widest text-white/85 drop-shadow md:text-[9px] lg:text-xs' }, z.mult + 'x payout')),
      !result && hasLocked && h('span', { className: 'animate-pop absolute -top-2.5 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-emerald-300/80 bg-gradient-to-r from-emerald-700/95 via-emerald-600/95 to-emerald-700/95 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-white shadow-[0_0_16px_rgba(16,185,129,0.75)] sm:-top-3 sm:px-3 sm:text-[11px] md:text-xs' }, 'BET PLACED ✔'),
      result && hasLocked && h('span', { className: 'animate-pop absolute -top-2.5 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border px-2 py-0.5 text-[9px] font-black uppercase tracking-wider shadow-lg sm:-top-3 sm:px-3 sm:text-xs md:text-sm ' + (isWin ? 'border-emerald-300 bg-emerald-600/95 text-white shadow-[0_0_20px_rgba(16,185,129,0.9)]' : 'border-rose-300/80 bg-rose-600/95 text-white shadow-[0_0_16px_rgba(244,63,94,0.8)]') },
        isWin ? 'WIN +' + fmt(locked[z.id] * z.mult) : 'LOSE -' + fmt(locked[z.id])),
      !result && amt > 0 && h('span', { className: 'absolute -bottom-2.5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-extrabold shadow-lg sm:-bottom-3 sm:px-3 sm:text-xs md:text-sm ' + (hasLocked && !pending[z.id] ? 'border-emerald-300/80 bg-emerald-950/90 text-emerald-300' : 'border-white/40 bg-black/85 text-yellow-300') },
        fmt(amt),
        hasLocked ? h(LockIcon, { className: 'h-3.5 w-3.5 text-emerald-300' }) : null))
  }))
}
