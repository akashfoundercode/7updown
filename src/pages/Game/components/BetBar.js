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
  const { chip, setChip, pending, locked, canBet, place, cancelBet, scale, clear, repeat } = useGameContext()
  const adj = useBoxAdjust('footer')
  const ctl = (label, iconSrc, fn) => h('button', { key: label, disabled: !canBet, onClick: fn, className: 'flex flex-col items-center justify-center rounded-xl transition ' + (canBet ? 'hover:brightness-110 active:scale-95' : 'cursor-not-allowed opacity-45') },
    h('img', { src: iconSrc, alt: label, className: 'pointer-events-none -mt-1 h-7 w-auto select-none rounded-xl object-contain md:h-9 lg:h-[52px]' }),
    h('span', { className: '-mt-0.5 text-[8px] font-semibold leading-none text-white/90 md:text-[9px] lg:-mt-1 lg:text-[11px]' }, label))
  const pendTotal = total(pending)
  const lockTotal = total(locked)
  const betTotal = pendTotal + lockTotal
  const boxCls = lockTotal > 0 && !pendTotal
    ? 'border-emerald-400/55 shadow-[0_0_22px_rgba(16,185,129,0.22),inset_0_1px_1px_rgba(255,255,255,0.2)]'
    : pendTotal > 0
      ? 'border-amber-300/55 shadow-[0_0_22px_rgba(251,191,36,0.22),inset_0_1px_1px_rgba(255,255,255,0.2)]'
      : 'border-sky-400/35 shadow-[inset_0_1px_1px_rgba(255,255,255,0.18)]'
  return h('div', { className: 'panel !p-1.5 lg:!p-3', style: boxWrapStyle(adj) },
    h('div', { className: 'flex items-center justify-between gap-1.5 md:gap-2 lg:flex-wrap lg:gap-3', style: innerScaleStyle(adj) },
      h('div', { className: 'relative flex shrink-0 items-center gap-2 rounded-xl border bg-gradient-to-b from-[#0c215c]/95 via-[#07133a]/95 to-[#040a22]/95 px-2.5 py-1 backdrop-blur-md transition lg:min-w-[205px] lg:gap-3 lg:rounded-2xl lg:px-4 lg:py-2.5 ' + boxCls },
        h('span', { className: 'absolute -top-[1px] left-1/2 hidden h-[1.5px] w-20 -translate-x-1/2 bg-gradient-to-r from-transparent via-yellow-300/70 to-transparent lg:block' }),
        h('span', { className: 'hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-yellow-200 via-yellow-400 to-amber-600 text-base font-black text-amber-950 shadow-[0_0_14px_rgba(250,204,21,0.45)] lg:flex' }, '₹'),
        h('div', { className: 'flex flex-col' },
          h('div', { className: 'flex items-center gap-1.5 text-[8px] font-extrabold uppercase tracking-[0.14em] text-sky-200/85 lg:gap-2 lg:text-[10px] lg:tracking-[0.18em]' },
            'Your Bet',
            lockTotal > 0 && h('span', { className: 'inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/20 px-1.5 py-0.5 text-[8px] font-black text-emerald-300 lg:px-2 lg:text-[9px]' },
              h('span', { className: 'h-1.5 w-1.5 rounded-full bg-emerald-400' }),
              'PLACED'),
            pendTotal > 0 && h('span', { className: 'inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/20 px-1.5 py-0.5 text-[8px] font-black text-amber-300 lg:px-2 lg:text-[9px]' },
              h('span', { className: 'h-1.5 w-1.5 animate-pulse rounded-full bg-amber-300' }),
              'PENDING')),
          h('div', { className: 'mt-0.5 bg-gradient-to-b from-white via-yellow-200 to-amber-500 bg-clip-text text-sm font-black leading-none tabular-nums text-transparent drop-shadow-[0_2px_10px_rgba(250,204,21,0.35)] md:text-lg lg:text-2xl' }, '₹ ' + betTotal.toLocaleString('en-IN'))),
        lockTotal > 0 && canBet && h('button', { onClick: cancelBet, title: 'Cancel active bet & refund', className: 'ml-auto rounded-lg border border-rose-400/50 bg-rose-500/20 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-rose-200 transition hover:bg-rose-500/35 active:scale-95 lg:px-2.5 lg:py-1 lg:text-[10px]' }, 'Cancel')),
      h('div', { className: 'flex shrink-0 gap-1 md:gap-2 lg:gap-3' }, CHIPS.map((c) =>
        h('button', { key: c.v, onClick: () => setChip(c.v), className: 'flex h-8 w-8 items-center justify-center rounded-full transition md:h-11 md:w-11 lg:h-[64px] lg:w-[64px] ' + (chip === c.v ? 'scale-110 ring-2 ring-yellow-300 shadow-[0_0_25px_#facc15] lg:ring-4' : 'opacity-90 hover:opacity-100') },
          h('img', { src: COIN_IMGS[c.v], alt: c.l, className: 'pointer-events-none h-full w-full select-none rounded-full object-contain' })))),
      h('div', { className: 'flex shrink-0 gap-1 md:gap-1.5 lg:gap-2' }, ctl('1/2', halfImg, () => scale(0.5)), ctl('2x', twoXImg, () => scale(2)), ctl('Clear', deleteImg, clear), ctl('Repeat', refreshImg, repeat)),
      h('button', { disabled: !canBet, onClick: place, className: 'shrink-0 rounded-2xl transition ' + (canBet ? (total(pending) > 0 ? 'cursor-pointer hover:brightness-110 active:scale-95 ring-2 ring-emerald-400/85 shadow-[0_0_24px_rgba(52,211,153,0.6)]' : 'cursor-pointer hover:brightness-110 active:scale-95') : 'cursor-not-allowed opacity-45') },
        h('img', { src: placeBetImg, alt: 'PLACE BET', className: 'pointer-events-none h-9 w-auto select-none object-contain md:h-12 lg:h-[68px]' }))))
}
