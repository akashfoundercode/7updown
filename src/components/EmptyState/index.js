import React from 'react'
const h = React.createElement
const EmptyState = ({ title = 'Kuch nahi mila', text = '' }) =>
  h('div', { className: 'p-10 text-center' }, h('div', { className: 'text-4xl' }, '🎲'), h('div', { className: 'mt-2 font-bold' }, title), h('div', { className: 'text-sm text-slate-400' }, text))
export default EmptyState
