export const ROUND_TIME = 25
export const START_BALANCE = 2500
export const EMPTY = { down: 0, lucky: 0, up: 0 }
export const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] }
export const SEED_HISTORY = [[6, 4], [2, 5], [1, 6], [5, 5], [2, 3], [6, 1], [3, 5], [2, 5]]
export const ZONES = [
  { id: 'down', name: '7 DOWN', range: '2 – 6', mult: 2, icon: '▼', bg: 'from-blue-500 to-blue-900 border-sky-300 shadow-[0_0_35px_rgba(37,99,235,.7)]', ic: 'text-sky-300' },
  { id: 'lucky', name: 'LUCKY 7', range: '7', mult: 5, icon: '★', bg: 'from-yellow-400 to-amber-700 border-yellow-200 shadow-[0_0_35px_rgba(245,158,11,.7)]', ic: 'text-yellow-200' },
  { id: 'up', name: '7 UP', range: '8 – 12', mult: 2, icon: '▲', bg: 'from-green-500 to-green-900 border-green-300 shadow-[0_0_35px_rgba(34,197,94,.7)]', ic: 'text-green-300' },
]
export const CHIPS = [
  { v: 10, l: '10', c: 'from-purple-500 to-purple-800' },
  { v: 50, l: '50', c: 'from-blue-500 to-blue-800' },
  { v: 100, l: '100', c: 'from-green-500 to-green-800' },
  { v: 500, l: '500', c: 'from-orange-400 to-orange-700' },
  { v: 1000, l: '1K', c: 'from-pink-500 to-rose-800' },
]
