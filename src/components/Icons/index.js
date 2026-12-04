import React from 'react'
const h = React.createElement

const svg = (cls, ...children) => h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', className: cls }, ...children)

export const RulesIcon = ({ className = 'h-5 w-5' }) => svg(className,
  h('path', { d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' }),
  h('polyline', { points: '14 2 14 8 20 8' }),
  h('line', { x1: 8, y1: 13, x2: 16, y2: 13 }),
  h('line', { x1: 8, y1: 17, x2: 13, y2: 17 }))

export const HistoryIcon = ({ className = 'h-5 w-5' }) => svg(className,
  h('path', { d: 'M3 12a9 9 0 1 0 3-6.7L3 8' }),
  h('polyline', { points: '3 3 3 8 8 8' }),
  h('polyline', { points: '12 7 12 12 15 14' }))

export const SettingsIcon = ({ className = 'h-5 w-5' }) => svg(className,
  h('circle', { cx: 12, cy: 12, r: 3 }),
  h('path', { d: 'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.84 1 1.51 1H21a2 2 0 0 1 0 4h-.09c-.67 0-1.25.4-1.51 1z' }))

export const ExitIcon = ({ className = 'h-5 w-5' }) => svg(className,
  h('path', { d: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4' }),
  h('polyline', { points: '16 17 21 12 16 7' }),
  h('line', { x1: 21, y1: 12, x2: 9, y2: 12 }))

export const UserIcon = ({ className = 'h-5 w-5' }) => svg(className,
  h('path', { d: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2' }),
  h('circle', { cx: 12, cy: 7, r: 4 }))

export const ChartIcon = ({ className = 'h-4 w-4' }) => svg(className,
  h('line', { x1: 18, y1: 20, x2: 18, y2: 10 }),
  h('line', { x1: 12, y1: 20, x2: 12, y2: 4 }),
  h('line', { x1: 6, y1: 20, x2: 6, y2: 14 }))

export const RefreshIcon = ({ className = 'h-4 w-4' }) => svg(className,
  h('polyline', { points: '23 4 23 10 17 10' }),
  h('path', { d: 'M20.49 15a9 9 0 1 1-2.12-9.36L23 10' }))

export const ClockIcon = ({ className = 'h-4 w-4' }) => svg(className,
  h('circle', { cx: 12, cy: 13, r: 8 }),
  h('path', { d: 'M12 9v4l2 2' }),
  h('path', { d: 'M9 2h6' }))

export const LockIcon = ({ className = 'h-3.5 w-3.5' }) => svg(className,
  h('rect', { x: 3, y: 11, width: 18, height: 11, rx: 2 }),
  h('path', { d: 'M7 11V7a5 5 0 0 1 10 0v4' }))

export const TrophyIcon = ({ className = 'h-5 w-5' }) => svg(className,
  h('path', { d: 'M6 9H4a2 2 0 0 1-2-2V5h4' }),
  h('path', { d: 'M18 9h2a2 2 0 0 0 2-2V5h-4' }),
  h('path', { d: 'M6 4h12v6a6 6 0 0 1-12 0V4z' }),
  h('path', { d: 'M12 16v4' }),
  h('path', { d: 'M8 20h8' }))
