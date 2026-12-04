import React from 'react'
const V = {
  primary: 'bg-primary text-white hover:brightness-110',
  danger: 'bg-red-600 text-white hover:brightness-110',
  ghost: 'border border-blue-400/30 bg-[#0c1b52] text-white hover:bg-[#13286f]',
}
const Button = ({ title, onClick, className = '', variant = 'primary', disabled = false }) =>
  React.createElement('button', { onClick, disabled, className: 'rounded-lg px-4 py-2 font-semibold transition active:scale-95 disabled:opacity-50 ' + V[variant] + ' ' + className }, title)
export default Button
