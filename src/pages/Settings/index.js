import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGameContext } from '@/context/GameContext'
import Input from '@/components/Input'
import Button from '@/components/Button'
import Modal from '@/components/Modal'
import PageOverlay from '@/components/PageOverlay'
import { getLayoutKey, getLayoutDefaults, loadAllLayout } from '@/utils/layoutAdjust'
const h = React.createElement
const RING_DEF = { x: -16, y: 69, size: 164, tilt: 16 }
const SECTIONS = [
  ['navbar', 'Navbar'],
  ['ring', 'Ring'],
  ['dice', 'Dice'],
  ['recent', 'Recent'],
  ['trend', 'Trend'],
  ['timer', 'Timer'],
  ['zones', 'Zones'],
  ['footer', 'Footer'],
]

function getRingMeta() {
  const w = typeof window !== 'undefined' ? window.innerWidth : 1280
  if (w < 768) return { key: 'ringAdjust_sm', def: { x: -34, y: -7, size: 111, tilt: 15 } }
  if (w < 1024) return { key: 'ringAdjust_md', def: { x: -34, y: -7, size: 111, tilt: 15 } }
  return { key: 'ringAdjust_lg', def: RING_DEF }
}

function loadRing() {
  const { key, def } = getRingMeta()
  try { return { ...def, ...JSON.parse(localStorage.getItem(key) || '{}') } } catch { return def }
}

export default function Settings() {
  const { user, name, setName, resetAll, logout } = useGameContext()
  const nav = useNavigate()
  const [open, setOpen] = useState(false)
  const [sec, setSec] = useState('ring')
  const [ring, setRing] = useState(loadRing)
  const [layout, setLayout] = useState(loadAllLayout)
  const [copied, setCopied] = useState(false)

  const copyActive = () => {
    const payload = sec === 'ring' ? ring : { [sec]: layout[sec] }
    navigator.clipboard?.writeText(JSON.stringify(payload))
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const updateRing = (k, val) => {
    const next = { ...ring, [k]: Number(val) }
    setRing(next)
    localStorage.setItem(getRingMeta().key, JSON.stringify(next))
    window.dispatchEvent(new Event('ringAdjust'))
  }
  const updateBox = (k, val) => {
    const next = { ...layout, [sec]: { ...layout[sec], [k]: Number(val) } }
    setLayout(next)
    localStorage.setItem(getLayoutKey(), JSON.stringify(next))
    window.dispatchEvent(new Event('layoutAdjust'))
  }
  const resetActive = () => {
    if (sec === 'ring') {
      const { key, def } = getRingMeta()
      setRing(def)
      localStorage.removeItem(key)
      localStorage.removeItem('ringAdjust')
      window.dispatchEvent(new Event('ringAdjust'))
    } else {
      const def = getLayoutDefaults()
      const next = { ...layout, [sec]: def[sec] }
      setLayout(next)
      localStorage.setItem(getLayoutKey(), JSON.stringify(next))
      window.dispatchEvent(new Event('layoutAdjust'))
    }
  }
  const slider = (label, val, min, max, unit, onChange) => h('div', { key: label, className: 'space-y-0.5' },
    h('div', { className: 'flex justify-between text-[11px] font-bold text-sky-200' },
      h('span', null, label),
      h('span', { className: 'tabular-nums text-yellow-300' }, `${val}${unit}`)),
    h('input', {
      type: 'range',
      min,
      max,
      value: val,
      onChange: (e) => onChange(e.target.value),
      className: 'w-full accent-yellow-400 cursor-pointer',
    }))

  return h(PageOverlay, { title: 'Settings', maxW: 'max-w-md', draggable: true },
    h('div', { className: 'space-y-3' },
      h(Input, { label: 'Player name', value: name, onChange: setName }),
      h('div', { className: 'space-y-2.5 rounded-xl border border-sky-400/25 bg-[#061238]/75 p-3' },
        h('div', { className: 'flex items-center justify-between' },
          h('span', { className: 'text-xs font-black uppercase tracking-wider text-white' }, 'Manual Layout'),
          h('div', { className: 'flex items-center gap-2' },
            h('button', { type: 'button', onClick: copyActive, className: 'rounded-md border border-emerald-400/40 bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300 transition hover:bg-emerald-500/35' }, copied ? 'Copied ✔' : 'Copy'),
            h('button', { type: 'button', onClick: resetActive, className: 'text-[11px] font-bold text-sky-300 hover:text-yellow-300' }, 'Reset'))),
        h('div', { className: 'flex flex-wrap gap-1' }, SECTIONS.map(([id, lbl]) =>
          h('button', {
            key: id,
            type: 'button',
            onClick: () => setSec(id),
            className: 'rounded-lg border px-2 py-1 text-[10px] font-extrabold uppercase tracking-wider transition ' + (sec === id ? 'border-yellow-300 bg-yellow-400/20 text-yellow-200' : 'border-sky-400/20 bg-[#040c29] text-slate-300 hover:text-white'),
          }, lbl))),
        sec === 'ring'
          ? h('div', { className: 'space-y-2' },
              slider('Left / Right', ring.x, -250, 250, 'px', (v) => updateRing('x', v)),
              slider('Up / Down', ring.y, -200, 200, 'px', (v) => updateRing('y', v)),
              slider('Size', ring.size, 40, 220, '%', (v) => updateRing('size', v)),
              slider('Tilt', ring.tilt, 15, 100, '%', (v) => updateRing('tilt', v)))
          : h('div', { className: 'space-y-2' },
              slider('Left / Right (x)', layout[sec].x, -250, 250, 'px', (v) => updateBox('x', v)),
              slider('Up / Down (y)', layout[sec].y, -250, 250, 'px', (v) => updateBox('y', v)),
              slider('Box Scale', layout[sec].scale, 40, 200, '%', (v) => updateBox('scale', v)),
              slider('Border Pad', layout[sec].pad, 0, 100, 'px', (v) => updateBox('pad', v)),
              slider('Content Scale', layout[sec].inner, 40, 160, '%', (v) => updateBox('inner', v)))),
      h('div', { className: 'flex flex-wrap gap-3' },
        h(Button, { title: 'Reset game data', variant: 'danger', onClick: () => setOpen(true) }),
        user && h(Button, { title: 'Logout', variant: 'ghost', onClick: () => { logout(); nav('/') } }))),
    h(Modal, { open, title: 'Confirm reset?', onClose: () => setOpen(false) },
      h('p', { className: 'mb-4 text-slate-300' }, 'Your balance and history will be reset to default.'),
      h('div', { className: 'flex gap-3' },
        h(Button, { title: 'Yes, reset', variant: 'danger', onClick: () => { resetAll(); setOpen(false) } }),
        h(Button, { title: 'Cancel', variant: 'ghost', onClick: () => setOpen(false) }))))
}
