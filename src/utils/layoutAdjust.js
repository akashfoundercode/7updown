import { useState, useEffect } from 'react'

export const LOCKED_LAYOUT = {
  navbar: { x: -49, y: 25, scale: 134, pad: 20, inner: 100 },
  recent: { x: -159, y: -81, scale: 163, pad: 42, inner: 99 },
  trend: { x: 175, y: -134, scale: 150, pad: 37, inner: 91 },
  timer: { x: 185, y: 23, scale: 141, pad: 47, inner: 112 },
  dice: { x: 22, y: -10, scale: 105, pad: 0, inner: 100 },
  zones: { x: 7, y: -77, scale: 140, pad: 12, inner: 91 },
  footer: { x: 0, y: -33, scale: 144, pad: 60, inner: 96 },
}

export const COMPACT_LAYOUT = {
  navbar: { x: 0, y: 0, scale: 100, pad: 0, inner: 100 },
  recent: { x: -29, y: 2, scale: 65, pad: 18, inner: 86 },
  trend: { x: -55, y: 6, scale: 104, pad: 40, inner: 65 },
  timer: { x: -58, y: -2, scale: 80, pad: 30, inner: 68 },
  dice: { x: 0, y: 0, scale: 100, pad: 0, inner: 100 },
  zones: { x: -34, y: -27, scale: 87, pad: 7, inner: 62 },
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

export const boxWrapStyle = (c) => {
  const w = typeof window !== 'undefined' ? window.innerWidth : 1280
  const factor = Math.max(0.5, Math.min(1, w / 1280))
  return {
    transform: `translate(${Math.round(c.x * factor)}px, ${Math.round(c.y * factor)}px) scale(${c.scale / 100})`,
    ...(c.pad ? { padding: Math.round(c.pad * factor) + 'px' } : {}),
  }
}

export const innerScaleStyle = (c) => {
  const w = typeof window !== 'undefined' ? window.innerWidth : 1280
  const factor = Math.max(0.5, Math.min(1, w / 1280))
  return {
    transform: `scale(${(c.inner / 100) * factor})`,
    transformOrigin: 'center center',
  }
}
