import React from 'react'
const Input = ({ label, value, onChange, type = 'text', className = '', ...rest }) =>
  React.createElement('label', { className: 'block ' + className },
    label && React.createElement('span', { className: 'mb-1 block text-sm text-slate-300' }, label),
    React.createElement('input', { type, value, onChange: (e) => onChange(e.target.value), className: 'w-full rounded-lg border border-blue-400/30 bg-[#0c1b52] px-3 py-2 outline-none focus:border-sky-400', ...rest }))
export default Input
