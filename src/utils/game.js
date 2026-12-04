import { ZONES } from '@/constants/game'
export const zoneOf = (s) => (s < 7 ? 'down' : s === 7 ? 'lucky' : 'up')
export const sumColor = (s) => (s < 7 ? 'text-sky-400' : s === 7 ? 'text-yellow-400' : 'text-green-400')
export const total = (b) => b.down + b.lucky + b.up
export const settle = (locked, sum) => {
  const zone = ZONES.find((z) => z.id === zoneOf(sum))
  return { zone, win: locked[zone.id] * zone.mult }
}
export const scaleBets = (b, f) => {
  const s = (x) => Math.max(0, Math.floor((x * f) / 10) * 10)
  return { down: s(b.down), lucky: s(b.lucky), up: s(b.up) }
}
