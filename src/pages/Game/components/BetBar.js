import React from 'react'
import { CHIPS } from '@/constants/game'
import { useGameContext } from '@/context/GameContext'
import { total } from '@/utils/game'
import { useBoxAdjust, boxWrapStyle, innerScaleStyle } from '@/utils/layoutAdjust'
import placeBetImg from '@/assets/images/placebet.svg'
import coin10 from '@/assets/coins/10.svg'
import coin50 from '@/assets/coins/50.svg'
import coin100 from '@/assets/coins/100.svg'
import coin500 from '@/assets/coins/500.svg'
import coin1000 from '@/assets/coins/1000.svg'
import halfImg from '@/assets/images/half.svg'
import twoXImg from '@/assets/images/2x.svg'
import deleteImg from '@/assets/images/delete.svg'
import refreshImg from '@/assets/images/refresh.svg'
const h = React.createElement

const COIN_IMGS = { 10: coin10, 50: coin50, 100: coin100, 500: coin500, 1000: coin1000 }

export default function BetBar() {
  const { chip, setChip, pending, locked, canBet, place, scale, clear, repeat } = useGameContext()
  const adj = useBoxAdjust('footer')
  const ctl = (label, iconSrc, fn) => h('button', { key: label, onClick: fn, className: 'flex flex-col items-center justify-center rounded-xl transition hover:brightness-110 active:scale-95' },
    h('img', { src: iconSrc, alt: label, className: 'pointer-events-none -mt-1 h-[46px] w-auto select-none rounded-xl object-contain md:h-[52px]' }),
    h('span', { className: '-mt-1 text-[11px] font-semibold leading-none text-white/90' }, label))
  return h('div', { className: 'panel', style: boxWrapStyle(adj) },
    h('div', { className: 'flex flex-wrap items-center justify-center gap-3 lg:justify-between', style: innerScaleStyle(adj) },
      h('div', { className: 'flex min-w-[175px] items-center justify-between rounded-xl border border-sky-400/25 bg-[#081747]/90 px-4 py-2' },
        h('div', null, h('div', { className: 'text-xs text-slate-300' }, 'Your Bet'), h('div', { className: 'text-2xl font-black text-yellow-400' }, '₹ ' + (total(pending) || total(locked)))),
        h('span', { className: 'text-slate-400' }, '⌄')),
      h('div', { className: 'flex gap-2.5 md:gap-3' }, CHIPS.map((c) =>
        h('button', { key: c.v, onClick: () => setChip(c.v), className: 'flex h-[60px] w-[60px] items-center justify-center rounded-full transition md:h-[64px] md:w-[64px] ' + (chip === c.v ? 'scale-110 ring-4 ring-yellow-300 shadow-[0_0_25px_#facc15]' : 'opacity-90 hover:opacity-100') },
          h('img', { src: COIN_IMGS[c.v], alt: c.l, className: 'pointer-events-none h-full w-full select-none rounded-full object-contain' })))),
      h('div', { className: 'flex gap-2' }, ctl('1/2', halfImg, () => scale(0.5)), ctl('2x', twoXImg, () => scale(2)), ctl('Clear', deleteImg, clear), ctl('Repeat', refreshImg, repeat)),
      h('button', { onClick: place, className: 'rounded-2xl transition hover:brightness-110 active:scale-95 ' + (canBet ? 'cursor-pointer' : 'cursor-default opacity-50') },
        h('img', { src: placeBetImg, alt: 'PLACE BET', className: 'pointer-events-none h-[60px] w-auto select-none object-contain md:h-[68px]' }))))
}
