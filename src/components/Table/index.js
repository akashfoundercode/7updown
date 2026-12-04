import React from 'react'
import EmptyState from '@/components/EmptyState'
const h = React.createElement
const Table = ({ columns, rows }) => !rows.length ? h(EmptyState, { title: 'Abhi koi data nahi' }) :
  h('div', { className: 'overflow-x-auto' }, h('table', { className: 'w-full text-left' },
    h('thead', null, h('tr', { className: 'border-b border-white/10 text-slate-400' }, columns.map((c) => h('th', { key: c.key, className: 'p-3' }, c.title)))),
    h('tbody', null, rows.map((r, i) => h('tr', { key: r.id || i, className: 'border-b border-white/5' },
      columns.map((c) => h('td', { key: c.key, className: 'p-3' }, c.render ? c.render(r) : r[c.key])))))))
export default Table
