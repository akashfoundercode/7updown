import React, { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { GameProvider, useGameContext } from '@/context/GameContext'
import Loader from '@/components/Loader'
import backgroundImg from '@/assets/images/background.svg'
import TopBar from './TopBar'
const h = React.createElement

function Shell() {
  const { toast } = useGameContext()
  return h('div', { className: 'relative flex min-h-screen flex-col overflow-x-hidden p-2 md:p-4' },
    h('img', { src: backgroundImg, alt: '', 'aria-hidden': true, className: 'pointer-events-none fixed inset-0 z-0 h-full w-full object-cover select-none' }),
    h('div', { className: 'relative z-10 mx-auto flex w-full max-w-[1500px] flex-1 flex-col gap-3' }, h(TopBar), h(Suspense, { fallback: h(Loader) }, h(Outlet))),
    toast && h('div', { className: 'animate-pop fixed bottom-28 left-1/2 z-50 -translate-x-1/2 rounded-full bg-black/85 px-5 py-2 font-semibold text-yellow-300' }, toast))
}
export default function MainLayout() { return h(GameProvider, null, h(Shell)) }
