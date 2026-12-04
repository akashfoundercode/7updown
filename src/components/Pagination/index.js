import React from 'react'
import Button from '@/components/Button'
const h = React.createElement
const Pagination = ({ page, total, pageSize = 8, onChange }) => {
  const pages = Math.max(1, Math.ceil(total / pageSize))
  return h('div', { className: 'flex items-center justify-center gap-3 p-3' },
    h(Button, { title: '‹ Prev', variant: 'ghost', disabled: page <= 1, onClick: () => onChange(page - 1) }),
    h('span', null, page + ' / ' + pages),
    h(Button, { title: 'Next ›', variant: 'ghost', disabled: page >= pages, onClick: () => onChange(page + 1) }))
}
export default Pagination
