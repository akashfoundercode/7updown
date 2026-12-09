import React from 'react'
import PageOverlay from '@/components/PageOverlay'
const h = React.createElement
export default function Rules() {
  return h(PageOverlay, { title: 'Rules' },
    h('ul', { className: 'list-disc space-y-2.5 pl-5 text-slate-200' },
      h('li', null, 'Two dice are rolled with a total sum from 2 to 12.'),
      h('li', null, '7 DOWN (2–6) and 7 UP (8–12) pay 2x.'),
      h('li', null, 'LUCKY 7 (sum = 7) pays 5x.'),
      h('li', null, 'Select a chip, tap a bet zone, then press PLACE BET.'),
      h('li', null, 'This game uses virtual coins only — no real money.')))
}
