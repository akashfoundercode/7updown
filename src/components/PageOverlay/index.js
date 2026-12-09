import React, { useEffect, useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
const h = React.createElement

export default function PageOverlay({ title, maxW = 'max-w-2xl', draggable = false, children }) {
  const nav = useNavigate()
  const close = () => nav('/')
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const dragRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!draggable) return
    const onMove = (e) => {
      if (!dragRef.current) return
      const { sx, sy, ox, oy } = dragRef.current
      setPos({ x: ox + (e.clientX - sx), y: oy + (e.clientY - sy) })
    }
    const onUp = () => { dragRef.current = null }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
  }, [draggable])

  const startDrag = (e) => {
    if (!draggable || e.target.closest('button')) return
    dragRef.current = { sx: e.clientX, sy: e.clientY, ox: pos.x, oy: pos.y }
  }

  return h('div', { onClick: close, className: 'fixed inset-0 z-40 flex items-center justify-center p-4 ' + (draggable ? 'bg-black/15' : 'bg-black/60 backdrop-blur-sm') },
    h('div', {
      onClick: (e) => e.stopPropagation(),
      style: draggable ? { transform: `translate(${pos.x}px, ${pos.y}px)` } : undefined,
      className: 'panel animate-pop relative max-h-[90vh] w-full overflow-y-auto p-5 shadow-2xl sm:p-6 ' + maxW,
    },
    h('div', {
      onPointerDown: startDrag,
      className: 'mb-4 flex items-center justify-between border-b border-sky-400/20 pb-3 ' + (draggable ? 'cursor-grab active:cursor-grabbing select-none' : ''),
    },
    h('div', { className: 'flex items-center gap-2' },
      h('h2', { className: 'text-xl font-extrabold tracking-wide text-yellow-300 sm:text-2xl' }, title),
      draggable && h('span', { className: 'rounded bg-sky-400/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sky-300' }, 'Drag me')),
    h('button', { onClick: close, 'aria-label': 'Close', className: 'flex h-8 w-8 items-center justify-center rounded-full border border-sky-400/30 bg-[#0b1f5c] text-sm font-bold text-slate-200 transition hover:border-rose-400 hover:bg-rose-500/80 hover:text-white active:scale-95' }, '✕')),
    children))
}
