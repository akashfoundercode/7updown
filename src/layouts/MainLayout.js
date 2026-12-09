import React, { Suspense, lazy, useState, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { GameProvider, useGameContext } from '@/context/GameContext'
import Loader from '@/components/Loader'
import RotateOverlay from '@/components/RotateOverlay'
import backgroundImg from '@/assets/images/background.svg'
import TopBar from './TopBar'
const h = React.createElement
const Game = lazy(() => import('@/pages/Game'))

const REF_W = 844
const REF_H = 390

function useCompactStage() {
  const [vp, setVp] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 720,
  }))
  useEffect(() => {
    const onResize = () => setVp({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', onResize)
    window.addEventListener('orientationchange', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('orientationchange', onResize)
    }
  }, [])
  if (vp.w >= 1024) return null
  const scale = Math.min(vp.w / REF_W, vp.h / REF_H)
  return {
    width: `${vp.w / scale}px`,
    height: `${vp.h / scale}px`,
    transform: `scale(${scale})`,
    transformOrigin: 'top left',
  }
}

function Shell() {
  const { toast } = useGameContext()
  const stageStyle = useCompactStage()
  return h('div', { className: 'fixed inset-0 flex flex-col overflow-hidden overscroll-none bg-[#02081c] lg:p-3' },
    h('img', { src: backgroundImg, alt: '', 'aria-hidden': true, className: 'pointer-events-none fixed inset-0 z-0 h-full w-full object-fill select-none lg:object-cover' }),
    h('div', {
      style: stageStyle || undefined,
      className: stageStyle
        ? 'relative z-10 flex flex-none flex-col gap-1 p-2 sm:gap-1.5'
        : 'relative z-10 mx-auto flex min-h-0 w-full max-w-[1500px] flex-1 flex-col gap-1 lg:gap-2.5',
    },
      h(TopBar),
      h(Suspense, { fallback: h(Loader) }, h(Game)),
      h(Suspense, { fallback: null }, h(Outlet))),
    toast && h('div', { className: 'animate-pop pointer-events-none fixed top-4 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full border border-yellow-300/70 bg-gradient-to-r from-[#07143a]/95 via-[#0f2974]/95 to-[#07143a]/95 px-7 py-2.5 text-sm font-black tracking-wide text-yellow-200 shadow-[0_0_28px_rgba(250,204,21,0.4),inset_0_1px_1px_rgba(255,255,255,0.25)] backdrop-blur-md md:top-5 md:text-base' }, toast),
    h(RotateOverlay))
}
export default function MainLayout() { return h(GameProvider, null, h(Shell)) }
