import React from 'react'
import { PIPS } from '@/constants/game'
const Die = ({ v, cls, pip, rolling }) => React.createElement('div',
  { className: 'grid grid-cols-3 grid-rows-3 place-items-center bg-gradient-to-br from-white via-slate-100 to-slate-300 ' + cls + (rolling ? ' animate-roll' : '') },
  [...Array(9)].map((_, i) => React.createElement('span', { key: i, className: 'rounded-full ' + (PIPS[v].includes(i) ? pip : 'opacity-0') })))
export default Die
