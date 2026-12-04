import React from 'react'
const h = React.createElement
export default function Rules() {
  return h('div', { className: 'panel p-6' }, h('h2', { className: 'mb-4 text-2xl font-bold text-yellow-300' }, 'Rules'),
    h('ul', { className: 'list-disc space-y-2 pl-5 text-slate-200' },
      h('li', null, '2 dice roll hote hain, sum 2 se 12 tak.'),
      h('li', null, '7 DOWN (2–6) aur 7 UP (8–12) pe 2x payout.'),
      h('li', null, 'LUCKY 7 (sum = 7) pe 5x payout.'),
      h('li', null, 'Chip chuno, zone pe tap karo, phir PLACE BET dabao.'),
      h('li', null, 'Ye sirf virtual coins hain, real paisa nahi.')))
}
