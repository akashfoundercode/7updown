import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Logo from '@/assets/logos/Neon 7 Up Down Casino Logo.png'
import { RulesIcon, HistoryIcon, SettingsIcon, ExitIcon, UserIcon } from '@/components/Icons'
import { useGameContext } from '@/context/GameContext'
import { fmt } from '@/utils/format'
import { useBoxAdjust, boxWrapStyle, innerScaleStyle } from '@/utils/layoutAdjust'
const h = React.createElement

export default function TopBar() {
  const { user, balance, name, addCoins, logout } = useGameContext()
  const adj = useBoxAdjust('navbar')
  const nav = useNavigate()
  const { pathname } = useLocation()
  const item = (label, Icon, to) => {
    const active = to !== '/' && pathname === to
    return h('button', {
      key: label,
      onClick: () => nav(to),
      className: 'flex flex-col items-center gap-0.5 rounded-lg border px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wider transition active:scale-95 md:px-2 md:py-1 md:text-[9px] lg:rounded-xl lg:px-3 lg:py-1.5 lg:text-[10px] ' + (active
        ? 'border-yellow-300/60 bg-yellow-400/15 text-yellow-200 shadow-[0_0_16px_rgba(250,204,21,0.3)]'
        : 'border-sky-400/20 bg-[#071540]/75 text-slate-300 hover:border-sky-300/50 hover:bg-sky-400/15 hover:text-white hover:shadow-[0_0_14px_rgba(56,189,248,0.25)]'),
    }, h(Icon, { className: 'h-3 w-3 md:h-3.5 md:w-3.5 lg:h-4 lg:w-4 ' + (active ? 'text-yellow-300' : 'text-sky-300') }), label)
  }

  return h('div', { className: 'relative z-30 rounded-xl border border-sky-400/30 bg-gradient-to-b from-[#0d2466]/90 via-[#07143a]/95 to-[#040b24]/95 px-2 py-1 shadow-[0_10px_35px_rgba(2,6,23,0.7),inset_0_1px_1px_rgba(255,255,255,0.2)] backdrop-blur-md md:px-3 lg:rounded-2xl lg:px-4 lg:py-2', style: boxWrapStyle(adj) },
    h('span', { className: 'pointer-events-none absolute -top-[1px] left-1/2 h-[1.5px] w-32 -translate-x-1/2 bg-gradient-to-r from-transparent via-yellow-300/65 to-transparent lg:w-48' }),
    h('div', { className: 'flex w-full items-center justify-between gap-1 md:gap-2 lg:flex-wrap lg:gap-3', style: innerScaleStyle(adj) },
      h(Link, { to: '/', className: 'flex h-6 shrink-0 items-center md:h-8 lg:h-11' },
        h('img', { src: Logo, alt: 'Seven Up Seven Down', className: 'h-6 w-auto object-contain drop-shadow-[0_0_18px_rgba(56,189,248,0.7)] md:h-8 lg:h-11 lg:origin-left lg:scale-[1.7]' })),
      h('div', { className: 'flex shrink-0 items-center gap-1 rounded-full border border-yellow-300/35 bg-gradient-to-b from-[#0a1d54] to-[#040c29] px-1.5 py-0.5 shadow-[0_0_20px_rgba(250,204,21,0.14),inset_0_1px_1px_rgba(255,255,255,0.18)] md:gap-2 md:px-3 md:py-1 lg:gap-3 lg:px-3.5 lg:py-1.5' },
        h('span', { className: 'flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-b from-yellow-200 via-yellow-400 to-amber-600 text-[9px] font-black text-amber-950 shadow-[0_0_12px_rgba(250,204,21,0.45)] md:h-6 md:w-6 md:text-xs lg:h-8 lg:w-8 lg:text-base' }, '₹'),
        h('span', { className: 'bg-gradient-to-b from-white via-yellow-100 to-amber-400 bg-clip-text text-[11px] font-black tracking-wide tabular-nums text-transparent md:text-sm lg:text-lg' }, fmt(balance)),
        h('button', { onClick: addCoins, title: 'Add 1,000 coins', className: 'flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-b from-emerald-400 to-emerald-600 text-xs font-black text-white shadow-[0_0_12px_rgba(16,185,129,0.5)] transition hover:brightness-110 active:scale-95 md:h-6 md:w-6 md:text-base lg:h-8 lg:w-8 lg:text-xl' }, '+')),
      user
        ? h('div', { className: 'flex shrink-0 items-center gap-1 md:gap-2' },
            h('div', { className: 'hidden items-center gap-1.5 rounded-full border border-sky-400/35 bg-[#061238]/90 px-2.5 py-1 shadow-[inset_0_1px_1px_rgba(255,255,255,0.16)] md:flex lg:gap-2.5 lg:px-3.5 lg:py-1.5' },
              h('span', { className: 'flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-b from-sky-400 to-blue-700 text-white shadow-[0_0_10px_rgba(56,189,248,0.45)] lg:h-7 lg:w-7' }, h(UserIcon, { className: 'h-3 w-3 lg:h-4 lg:w-4' })),
              h('span', { className: 'max-w-[90px] truncate text-xs font-bold tracking-wide text-slate-100 lg:max-w-none lg:text-sm' }, name),
              h('span', { className: 'h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] lg:h-2 lg:w-2' })),
            h('button', { onClick: () => { logout(); nav('/') }, title: 'Logout', className: 'flex items-center gap-1 rounded-full border border-rose-400/50 bg-rose-500/20 px-2 py-1 text-[9px] font-black uppercase tracking-wider text-rose-200 shadow-[0_0_14px_rgba(244,63,94,0.25)] transition hover:bg-rose-500/35 active:scale-95 md:px-3 md:py-1.5 md:text-xs' },
              h(ExitIcon, { className: 'h-3 w-3 text-rose-300 md:h-3.5 md:w-3.5' }),
              'Logout'))
        : h('button', { onClick: () => nav('/login'), className: 'flex shrink-0 items-center gap-1.5 rounded-full border border-yellow-300/60 bg-gradient-to-b from-yellow-400/20 to-amber-500/20 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-yellow-200 shadow-[0_0_16px_rgba(250,204,21,0.25)] transition hover:brightness-110 active:scale-95 md:px-4 md:py-1.5 md:text-xs' },
            h(UserIcon, { className: 'h-3.5 w-3.5 text-yellow-300 md:h-4 md:w-4' }),
            'Login'),
      h('div', { className: 'flex shrink-0 items-center gap-1 lg:gap-1.5' }, item('Rules', RulesIcon, '/rules'), item('History', HistoryIcon, '/history'), item('Settings', SettingsIcon, '/settings'), item('Exit', ExitIcon, '/'))))
}
