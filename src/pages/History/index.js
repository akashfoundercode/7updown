import React, { useState } from 'react'
import { useGameContext } from '@/context/GameContext'
import Table from '@/components/Table'
import Pagination from '@/components/Pagination'
import PageOverlay from '@/components/PageOverlay'
import { fmt } from '@/utils/format'
import { sumColor } from '@/utils/game'
const h = React.createElement
const SIZE = 8

export default function History() {
  const { log } = useGameContext()
  const [page, setPage] = useState(1)
  const columns = [
    { key: 'sum', title: 'Result', render: (r) => h('div', { className: 'flex items-center gap-2' }, r.dice && h('span', { className: 'rounded bg-sky-400/15 px-1.5 py-0.5 text-xs font-bold text-sky-200' }, `${r.dice[0]} + ${r.dice[1]}`), h('b', { className: sumColor(r.sum) }, r.sum + ' • ' + r.name)) },
    { key: 'bet', title: 'Bet', render: (r) => fmt(r.bet) },
    { key: 'win', title: 'Profit', render: (r) => h('b', { className: r.win - r.bet >= 0 ? 'text-green-400' : 'text-red-400' }, (r.win - r.bet >= 0 ? '+' : '-') + fmt(Math.abs(r.win - r.bet))) },
  ]
  return h(PageOverlay, { title: 'My History' },
    h(Table, { columns, rows: log.slice((page - 1) * SIZE, page * SIZE) }),
    log.length > SIZE && h(Pagination, { page, total: log.length, pageSize: SIZE, onChange: setPage }))
}
