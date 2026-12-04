import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Logo from '@/assets/logos/logo.svg'
import { RulesIcon, HistoryIcon, SettingsIcon, ExitIcon, UserIcon } from '@/components/Icons'
import { useGameContext } from '@/context/GameContext'
import { fmt } from '@/utils/format'
const h = React.createElement

export default function TopBar() {
  const { balance, name, addCoins } = useGameContext()
  const nav = useNavigate()
  const item = (label, Icon, to) => h('button', { key: label, onClick: () => nav(to), className: 'flex flex-col items-center gap-0.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold tracking-wide text-slate-300 transition hover:bg-sky-400/10 hover:text-white' }, h(Icon, { className: 'h-5 w-5 text-sky-300' }), label)
  return h('div', { className: 'panel flex flex-wrap items-center justify-between gap-3 px-4 py-2' },
    h(Link, { to: '/', className: 'flex items-center gap-3' },
      h('img', { src: Logo, alt: 'logo', className: 'h-11 w-11 drop-shadow-[0_0_12px_rgba(56,189,248,0.5)]' }),
      h('h1', { className: 'text-xl font-black italic tracking-wider md:text-2xl' },
        h('span', { className: 'bg-gradient-to-b from-white to-sky-200 bg-clip-text text-transparent drop-shadow' }, 'SEVEN UP '),
        h('span', { className: 'bg-gradient-to-b from-yellow-300 to-amber-500 bg-clip-text text-transparent drop-shadow' }, '• SEVEN DOWN'))),
    h('div', { className: 'flex items-center gap-3 rounded-full border border-sky-400/30 bg-[#081747]/85 px-3 py-1.5 shadow-inner' },
      h('span', { className: 'flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-b from-yellow-300 to-amber-600 font-black text-amber-950 shadow' }, '₹'),
      h('span', { className: 'text-lg font-extrabold tracking-wide tabular-nums' }, fmt(balance)),
      h('button', { onClick: addCoins, className: 'flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-b from-green-400 to-green-600 text-xl font-black shadow-lg transition hover:brightness-110 active:scale-95' }, '+')),
    h('div', { className: 'hidden items-center gap-2.5 rounded-full border border-sky-400/30 bg-[#081747]/85 px-3 py-1.5 md:flex' },
      h('span', { className: 'flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-b from-sky-400 to-blue-700 text-white shadow' }, h(UserIcon, { className: 'h-4 w-4' })),
      h('span', { className: 'text-sm font-semibold tracking-wide text-slate-100' }, name + ' ⌄')),
    h('div', { className: 'flex items-center gap-1' }, item('Rules', RulesIcon, '/rules'), item('History', HistoryIcon, '/history'), item('Settings', SettingsIcon, '/settings'), item('Exit', ExitIcon, '/')))
}
