import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGameContext } from '@/context/GameContext'
import PageOverlay from '@/components/PageOverlay'
import Button from '@/components/Button'
const h = React.createElement

export default function Login() {
  const { login } = useGameContext()
  const nav = useNavigate()
  const [countryCode, setCountryCode] = useState('91')
  const [mobile, setMobile] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (!mobile.trim() || !password) return setError('Please enter mobile number and password')
    setLoading(true)
    const res = await login({ mobile: mobile.trim(), country_code: countryCode.trim() || '91', password })
    setLoading(false)
    if (!res.ok) return setError(res.message || 'Login failed')
    nav('/')
  }

  const inputCls = 'w-full rounded-xl border border-sky-400/35 bg-[#061238]/90 px-3.5 py-2.5 text-sm font-semibold text-white placeholder-slate-400 outline-none transition focus:border-yellow-300/70 focus:ring-2 focus:ring-yellow-300/20'

  return h(PageOverlay, { title: 'Player Login', maxW: 'max-w-md' },
    h('form', { onSubmit: submit, className: 'space-y-4' },
      error && h('div', { className: 'rounded-xl border border-rose-400/50 bg-rose-500/15 px-3.5 py-2 text-xs font-bold text-rose-200' }, error),
      h('div', { className: 'grid grid-cols-[90px_1fr] gap-2.5' },
        h('div', null,
          h('label', { className: 'mb-1 block text-xs font-bold uppercase tracking-wider text-sky-200/80' }, 'Code'),
          h('input', { type: 'text', value: countryCode, onChange: (e) => setCountryCode(e.target.value), placeholder: '91', className: inputCls })),
        h('div', null,
          h('label', { className: 'mb-1 block text-xs font-bold uppercase tracking-wider text-sky-200/80' }, 'Mobile'),
          h('input', { type: 'tel', value: mobile, onChange: (e) => setMobile(e.target.value), placeholder: '1234567890', className: inputCls }))),
      h('div', null,
        h('label', { className: 'mb-1 block text-xs font-bold uppercase tracking-wider text-sky-200/80' }, 'Password'),
        h('input', { type: 'password', value: password, onChange: (e) => setPassword(e.target.value), placeholder: 'Enter password', className: inputCls })),
      h(Button, { type: 'submit', title: loading ? 'Logging in...' : 'Login', disabled: loading, className: 'w-full' })))
}
