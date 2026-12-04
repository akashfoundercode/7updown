import React, { useState } from 'react'
import { BOXES, loadAdjust, saveAdjust } from '@/utils/layoutAdjust'
const h = React.createElement

export default function LayoutEditor() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('recent')
  const [all, setAll] = useState(loadAdjust)
  const [copied, setCopied] = useState(false)

  const cur = all[active]
  const update = (patch) => {
    const next = { ...all, [active]: { ...cur, ...patch } }
    setAll(next)
    saveAdjust(next)
  }
  const step = (k, d, min, max) => update({ [k]: Math.min(max, Math.max(min, cur[k] + d)) })
  const resetOne = () => {
    const def = BOXES.find((b) => b.id === active).def
    const next = { ...all, [active]: def }
    setAll(next)
    saveAdjust(next)
  }
  const resetAll = () => {
    const def = Object.fromEntries(BOXES.map((b) => [b.id, b.def]))
    setAll(def)
    saveAdjust(def)
  }
  const copyJson = () => {
    navigator.clipboard?.writeText(JSON.stringify(all))
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const btn = (lbl, fn) => h('button', { onClick: fn, className: 'rounded-lg border border-sky-400/30 bg-[#0b1f5c] px-2.5 py-1 text-xs font-bold text-white hover:bg-sky-500/30 active:scale-95' }, lbl)
  const slider = (label, key, min, max, unit) => h('label', { className: 'flex flex-col gap-1' },
    h('div', { className: 'flex justify-between text-[11px] text-slate-300' }, h('span', null, label), h('span', { className: 'font-bold text-white tabular-nums' }, cur[key] + unit)),
    h('input', { type: 'range', min, max, value: cur[key], onChange: (e) => update({ [key]: +e.target.value }), className: 'accent-sky-400' }))

  return h('div', { className: 'fixed right-3 top-20 z-50 flex flex-col items-end gap-2' },
    h('button', { onClick: () => setOpen((v) => !v), className: 'rounded-full border border-sky-400/40 bg-[#061138]/90 px-3.5 py-1.5 text-xs font-bold text-sky-200 shadow-lg backdrop-blur transition hover:bg-sky-500/25' }, open ? '✕ Close Editor' : '⚙️ Adjust Boxes'),
    open && h('div', { className: 'panel flex w-72 flex-col gap-3 p-3.5 text-xs shadow-2xl' },
      h('div', { className: 'flex flex-wrap gap-1' }, BOXES.map((b) =>
        h('button', { key: b.id, onClick: () => setActive(b.id), className: 'rounded-md px-2 py-1 text-[11px] font-bold transition ' + (active === b.id ? 'bg-sky-500 text-white' : 'bg-[#0b1f5c] text-slate-300 hover:text-white') }, b.label))),
      h('div', { className: 'grid grid-cols-3 place-items-center gap-1.5 rounded-xl bg-black/25 p-2' },
        h('span'), btn('▲ Up', () => step('y', -4, -250, 250)), h('span'),
        btn('◀ Left', () => step('x', -4, -250, 250)), h('span', { className: 'text-[11px] font-bold text-yellow-300 tabular-nums' }, cur.x + ', ' + cur.y), btn('Right ▶', () => step('x', 4, -250, 250)),
        h('span'), btn('▼ Down', () => step('y', 4, -250, 250)), h('span')),
      slider('Box Size (Bada / Chota)', 'scale', 60, 150, '%'),
      slider('Icons & Text Size', 'inner', 60, 150, '%'),
      cur.pad !== undefined && slider('Inner Padding', 'pad', 0, 48, 'px'),
      h('div', { className: 'flex items-center justify-between gap-2 pt-1' },
        btn('Reset Box', resetOne),
        btn('Reset All', resetAll),
        h('button', { onClick: copyJson, className: 'rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-bold text-white hover:bg-emerald-500 active:scale-95' }, copied ? 'Copied!' : 'Copy'))))
}
