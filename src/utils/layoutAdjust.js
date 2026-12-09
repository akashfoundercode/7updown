import { useState, useEffect } from 'react'

export const LOCKED_LAYOUT = {
  recent: { x: 0, y: -10, scale: 106, pad: 36, inner: 99 },
  trend: { x: 0, y: 0, scale: 102, pad: 26, inner: 90 },
  timer: { x: 0, y: 0, scale: 98, pad: 42, inner: 108 },
  dice: { x: 0, y: 0, scale: 105, pad: 0, inner: 100 },
  zones: { x: 0, y: 10, scale: 92, pad: 3, inner: 92 },
  footer: { x: 0, y: 0, scale: 100, pad: 10, inner: 96 },
}

export const COMPACT_LAYOUT = {
  recent: { x: -29, y: 2, scale: 65, pad: 18, inner: 86 },
  trend: { x: 34, y: 2, scale: 104, pad: 43, inner: 65 },
  timer: { x: 37, y: 3, scale: 85, pad: 24, inner: 60 },
  dice: { x: 0, y: 0, scale: 100, pad: 0, inner: 100 },
  zones: { x: -6, y: -49, scale: 95, pad: 0, inner: 100 },
  footer: { x: -3, y: 0, scale: 97, pad: 19, inner: 96 },
}

export function getLayoutKey() {
  const w = typeof window !== 'undefined' ? window.innerWidth : 1280
  return w < 768 ? 'layoutAdjust_sm' : w < 1024 ? 'layoutAdjust_md' : 'layoutAdjust_lg'
}

export function getLayoutDefaults() {
  const w = typeof window !== 'undefined' ? window.innerWidth : 1280
  return w >= 1024 ? LOCKED_LAYOUT : COMPACT_LAYOUT
}

export function loadAllLayout() {
  const base = getLayoutDefaults()
  try {
    const saved = JSON.parse(localStorage.getItem(getLayoutKey()) || '{}')
    const out = {}
    for (const k of Object.keys(base)) out[k] = { ...base[k], ...(saved[k] || {}) }
    return out
  } catch {
    return base
  }
}

export function useBoxAdjust(id) {
  const [all, setAll] = useState(loadAllLayout)
  useEffect(() => {
    const sync = () => setAll(loadAllLayout())
    window.addEventListener('resize', sync)
    window.addEventListener('layoutAdjust', sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('resize', sync)
      window.removeEventListener('layoutAdjust', sync)
      window.removeEventListener('storage', sync)
    }
  }, [])
  return all[id]
}

export const boxWrapStyle = (c) => ({
  transform: `translate(${c.x}px, ${c.y}px) scale(${c.scale / 100})`,
  ...(c.pad ? { padding: c.pad + 'px' } : {}),
})

export const innerScaleStyle = (c) => ({
  transform: `scale(${c.inner / 100})`,
  transformOrigin: 'center center',
})
