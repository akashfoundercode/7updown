import React from 'react'
import { PIPS } from '@/constants/game'
const h = React.createElement

const FACES = [
  [1, 'rotateY(0deg)'],
  [6, 'rotateY(180deg)'],
  [2, 'rotateY(90deg)'],
  [5, 'rotateY(-90deg)'],
  [3, 'rotateX(90deg)'],
  [4, 'rotateX(-90deg)'],
]

const TARGET = {
  1: [0, 0],
  2: [0, -90],
  3: [-90, 0],
  4: [90, 0],
  5: [0, 90],
  6: [0, 180],
}

function Face({ v, style, pip }) {
  return h('div', {
    style: { ...style, backfaceVisibility: 'hidden' },
    className: 'absolute inset-0 grid grid-cols-3 grid-rows-3 place-items-center rounded-[18px] border border-slate-300/80 bg-gradient-to-br from-white via-slate-100 to-slate-300 p-3 shadow-[inset_0_2px_6px_rgba(255,255,255,0.9),inset_0_-4px_10px_rgba(30,58,138,0.2)]',
  }, [...Array(9)].map((_, i) => h('span', { key: i, className: 'rounded-full ' + (PIPS[v].includes(i) ? pip : 'opacity-0') })))
}

export function Die3D({ v, rolling, alt }) {
  const [rx, ry] = TARGET[v] || [0, 0]
  const tiltY = alt ? -24 : 22
  const cubeStyle = {
    transformStyle: 'preserve-3d',
    transition: rolling ? 'none' : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
    ...(rolling ? {} : { transform: `rotateX(${rx - 18}deg) rotateY(${ry + tiltY}deg) rotateZ(${alt ? 6 : -6}deg)` }),
  }
  return h('div', { style: { perspective: '700px' }, className: 'h-[86px] w-[86px] sm:h-[94px] sm:w-[94px]' },
    h('div', {
      style: cubeStyle,
      className: 'relative h-full w-full ' + (rolling ? (alt ? 'animate-tumble2' : 'animate-tumble') : ''),
    }, FACES.map(([fv, rot]) => h(Face, {
      key: fv,
      v: fv,
      pip: 'h-3.5 w-3.5 sm:h-4 sm:w-4 bg-gradient-to-b from-blue-600 to-blue-900 shadow-[inset_0_2px_3px_rgba(0,0,0,0.5)]',
      style: { transform: `${rot} translateZ(43px)` },
    }))))
}

const Die = ({ v, cls, pip, rolling }) => h('div',
  { className: 'grid grid-cols-3 grid-rows-3 place-items-center bg-gradient-to-br from-white via-slate-100 to-slate-300 ' + cls + (rolling ? ' animate-tumble' : '') },
  [...Array(9)].map((_, i) => h('span', { key: i, className: 'rounded-full ' + (PIPS[v].includes(i) ? pip : 'opacity-0') })))

export default Die
