import React, { useEffect, useRef } from 'react'
const h = React.createElement

const PALETTES = [
  // Silver metallic (60%)
  { light: '#ffffff', mid: '#e2e8f0', dark: '#64748b' },
  { light: '#ffffff', mid: '#f1f5f9', dark: '#94a3b8' },
  { light: '#f8fafc', mid: '#cbd5e1', dark: '#475569' },
  { light: '#ffffff', mid: '#e2e8f0', dark: '#64748b' },
  { light: '#ffffff', mid: '#cbd5e1', dark: '#64748b' },
  { light: '#f8fafc', mid: '#f1f5f9', dark: '#94a3b8' },
  // Gold metallic (25%)
  { light: '#fffbeb', mid: '#fde047', dark: '#b45309' },
  { light: '#fef9c3', mid: '#facc15', dark: '#d97706' },
  { light: '#fffbeb', mid: '#fbbf24', dark: '#92400e' },
  // Royal / cyan blue (15%)
  { light: '#e0f2fe', mid: '#38bdf8', dark: '#0369a1' },
  { light: '#bae6fd', mid: '#60a5fa', dark: '#1d4ed8' },
]

function rand(min, max) {
  return min + Math.random() * (max - min)
}

function spawnConfettiBurst(particles, w, h, side, count) {
  const scaleY = Math.sqrt(Math.max(0.65, h / 820))
  const scaleX = Math.sqrt(Math.max(0.65, w / 1200))
  for (let i = 0; i < count; i++) {
    const fromLeft = side === 'left'
    const x = fromLeft ? rand(-10, w * 0.05) : rand(w * 0.95, w + 10)
    const y = h + rand(4, 24)
    const angle = fromLeft ? rand(-1.34, -0.42) : rand(-Math.PI + 0.42, -Math.PI + 1.34)
    const speed = rand(820, 1540) * scaleY
    const small = Math.random() < 0.45
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed * scaleX + (fromLeft ? rand(40, 180) : -rand(40, 180)),
      vy: Math.sin(angle) * speed,
      w: small ? rand(6, 9) : rand(10, 16),
      h: small ? rand(3, 4.5) : rand(4.5, 7.5),
      rot: rand(0, Math.PI * 2),
      rotVel: rand(-7, 7),
      tilt: rand(0, Math.PI * 2),
      tiltVel: rand(6, 14),
      flutterPhase: rand(0, Math.PI * 2),
      flutterFreq: rand(3.5, 6.5),
      flutterAmp: rand(35, 85),
      termVy: rand(155, 255),
      pal: PALETTES[Math.floor(Math.random() * PALETTES.length)],
      alpha: 1,
    })
  }
}

function spawnFirework(sparks, x, y, count) {
  const isGold = Math.random() < 0.72
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + rand(-0.12, 0.12)
    const sp = rand(70, 230)
    sparks.push({
      x,
      y,
      px: x,
      py: y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      life: 0,
      maxLife: rand(0.55, 1.05),
      color: isGold ? (i % 3 === 0 ? '#fffbeb' : '#fde047') : '#7dd3fc',
      star: i % 5 === 0,
      size: rand(1.4, 2.8),
    })
  }
}

export default function CelebrationCanvas({ roundId, layer = 'front' }) {
  const canvasRef = useRef(null)
  const triggeredRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !roundId || triggeredRef.current === roundId) return
    triggeredRef.current = roundId

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const isFront = layer === 'front'
    const particles = []
    const sparks = []
    const burstSchedule = isFront
      ? [
          { t: 0.25, count: 140 },
          { t: 0.52, count: 95 },
          { t: 0.8, count: 65 },
        ]
      : [
          { t: 0.25, count: 70 },
          { t: 0.55, count: 48 },
          { t: 0.82, count: 32 },
        ]
    const fireworkSchedule = isFront
      ? []
      : [
          { t: 0.85, rx: 0.34, ry: 0.28, count: 26 },
          { t: 1.25, rx: 0.66, ry: 0.25, count: 26 },
          { t: 1.65, rx: 0.5, ry: 0.2, count: 30 },
          { t: 2.1, rx: 0.4, ry: 0.34, count: 22 },
        ]

    let burstIdx = 0
    let fwIdx = 0
    let startTime = null
    let lastTime = null
    let rafId = 0

    const tick = (now) => {
      if (startTime === null) {
        startTime = now
        lastTime = now
      }
      const elapsed = (now - startTime) / 1000
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      while (burstIdx < burstSchedule.length && elapsed >= burstSchedule[burstIdx].t) {
        const c = burstSchedule[burstIdx].count
        spawnConfettiBurst(particles, width, height, 'left', c)
        spawnConfettiBurst(particles, width, height, 'right', c)
        burstIdx++
      }

      while (fwIdx < fireworkSchedule.length && elapsed >= fireworkSchedule[fwIdx].t) {
        const fw = fireworkSchedule[fwIdx]
        spawnFirework(sparks, width * fw.rx, height * fw.ry, fw.count)
        fwIdx++
      }

      ctx.clearRect(0, 0, width, height)

      const globalFade = elapsed > 2.8 ? Math.max(0, 1 - (elapsed - 2.8) / 0.65) : 1

      // Draw subtle firework streaks & stars behind dice
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]
        s.life += dt
        if (s.life >= s.maxLife) {
          sparks.splice(i, 1)
          continue
        }
        s.px = s.x
        s.py = s.y
        s.vx *= Math.exp(-2.8 * dt)
        s.vy = s.vy * Math.exp(-2.8 * dt) + 95 * dt
        s.x += s.vx * dt
        s.y += s.vy * dt
        const a = (1 - s.life / s.maxLife) * globalFade
        ctx.save()
        ctx.globalAlpha = a
        ctx.strokeStyle = s.color
        ctx.lineWidth = s.size
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(s.px, s.py)
        ctx.lineTo(s.x, s.y)
        ctx.stroke()
        if (s.star) {
          ctx.fillStyle = '#ffffff'
          ctx.beginPath()
          ctx.arc(s.x, s.y, s.size * 0.9, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.restore()
      }

      // Draw metallic confetti strips
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        const rising = p.vy < 0
        const drag = rising ? 1.85 : 1.15
        p.vx *= Math.exp(-drag * dt)
        if (rising) {
          p.vy += 940 * dt
        } else {
          p.vy = Math.min(p.termVy, p.vy + 310 * dt)
        }
        p.flutterPhase += p.flutterFreq * dt
        p.x += (p.vx + (rising ? 0 : Math.sin(p.flutterPhase) * p.flutterAmp)) * dt
        p.y += p.vy * dt
        p.rot += p.rotVel * dt
        p.tilt += p.tiltVel * dt

        if (p.y > height + 35) {
          particles.splice(i, 1)
          continue
        }

        const cosTilt = Math.cos(p.tilt)
        const absTilt = Math.abs(cosTilt)
        let color = cosTilt >= 0 ? p.pal.mid : p.pal.dark
        if (absTilt < 0.28) color = p.pal.light // metallic specular glint

        ctx.save()
        ctx.globalAlpha = p.alpha * globalFade
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.scale(1, Math.max(0.18, absTilt))
        ctx.fillStyle = color
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
        ctx.restore()
      }

      if (globalFade > 0 && (elapsed < 3.45 || particles.length > 0 || sparks.length > 0)) {
        rafId = requestAnimationFrame(tick)
      } else {
        ctx.clearRect(0, 0, width, height)
      }
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      ctx.clearRect(0, 0, width, height)
    }
  }, [roundId, layer])

  if (!roundId) return null

  return h('canvas', {
    ref: canvasRef,
    'aria-hidden': true,
    className: 'pointer-events-none fixed inset-0 h-full w-full ' + (layer === 'front' ? 'z-[45]' : 'z-[15]'),
  })
}
