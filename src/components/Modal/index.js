import React from 'react'
const h = React.createElement
const Modal = ({ open, title, onClose, children }) => !open ? null :
  h('div', { className: 'fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4', onClick: onClose },
    h('div', { className: 'panel animate-pop max-h-[80vh] w-full max-w-md overflow-auto p-6', onClick: (e) => e.stopPropagation() },
      h('div', { className: 'mb-4 flex items-center justify-between' },
        h('h3', { className: 'text-xl font-bold text-yellow-300' }, title),
        h('button', { className: 'text-2xl text-slate-300', onClick: onClose }, '×')),
      children))
export default Modal
