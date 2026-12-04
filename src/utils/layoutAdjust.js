export const LOCKED_LAYOUT = {
  recent: { x: 0, y: -16, scale: 113, pad: 41, inner: 99 },
  trend: { x: 0, y: 0, scale: 104, pad: 29, inner: 90 },
  timer: { x: 0, y: 0, scale: 99, pad: 48, inner: 112 },
  dice: { x: 0, y: 0, scale: 105, pad: 0, inner: 100 },
  zones: { x: 0, y: 16, scale: 92, pad: 3, inner: 92 },
  footer: { x: 0, y: 12, scale: 100, pad: 12, inner: 98 },
}

export const useBoxAdjust = (id) => LOCKED_LAYOUT[id]

export const boxWrapStyle = (c) => ({
  transform: `translate(${c.x}px, ${c.y}px) scale(${c.scale / 100})`,
  ...(c.pad ? { padding: c.pad + 'px' } : {}),
})

export const innerScaleStyle = (c) => ({
  transform: `scale(${c.inner / 100})`,
  transformOrigin: 'center center',
})
