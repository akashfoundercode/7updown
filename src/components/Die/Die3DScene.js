import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { PIPS } from '@/constants/game'
const h = React.createElement

const COORDS = [-0.36, 0, 0.36]
const FACE_CONFIGS = [
  { v: 1, pos: [0, 0, 0.661], rot: [0, 0, 0] },
  { v: 6, pos: [0, 0, -0.661], rot: [0, Math.PI, 0] },
  { v: 2, pos: [0.661, 0, 0], rot: [0, Math.PI / 2, 0] },
  { v: 5, pos: [-0.661, 0, 0], rot: [0, -Math.PI / 2, 0] },
  { v: 3, pos: [0, 0.661, 0], rot: [-Math.PI / 2, 0, 0] },
  { v: 4, pos: [0, -0.661, 0], rot: [Math.PI / 2, 0, 0] },
]

const TARGET_ROT = {
  1: [0, 0],
  2: [0, -Math.PI / 2],
  3: [Math.PI / 2, 0],
  4: [-Math.PI / 2, 0],
  5: [0, Math.PI / 2],
  6: [0, Math.PI],
}

const TAU = Math.PI * 2
function lerpAngle(cur, target, t) {
  const diff = ((((target - cur + Math.PI) % TAU) + TAU) % TAU) - Math.PI
  return cur + diff * t
}

function PipFace({ v, pos, rot }) {
  return h('group', { position: pos, rotation: rot },
    PIPS[v].map((idx) => {
      const col = idx % 3
      const row = Math.floor(idx / 3)
      return h('group', { key: idx, position: [COORDS[col], -COORDS[row], 0] },
        h('mesh', { position: [0, 0, 0.001] },
          h('circleGeometry', { args: [0.125, 24] }),
          h('meshStandardMaterial', { color: '#94a3b8', roughness: 0.6 })),
        h('mesh', { position: [0, 0, 0.002] },
          h('circleGeometry', { args: [0.105, 24] }),
          h('meshStandardMaterial', { color: '#1e3a8a', roughness: 0.3, metalness: 0.15 })))
    }))
}

const HOP_FACES = [1, 3, 6, 4, 2, 5]

function DieMesh({ v, phase, timer, basePos, alt }) {
  const ref = useRef()
  const resultStart = useRef(0)
  const rollStart = useRef(0)
  const hopPhase = useRef(alt ? 0.35 : 0)
  const prevPhase = useRef(phase)
  const dir = alt ? -1 : 1

  useFrame((state, delta) => {
    const g = ref.current
    if (!g) return
    const dt = Math.min(delta, 0.05)
    const t = state.clock.elapsedTime
    const k = 1 - Math.exp(-12 * dt)

    if (prevPhase.current !== phase) {
      if (phase === 'roll') rollStart.current = t
      if (phase === 'result') resultStart.current = t
      prevPhase.current = phase
    }

    if (phase === 'roll') {
      const rollElapsed = t - rollStart.current
      const [rx, ry] = TARGET_ROT[v] || [0, 0]
      if (rollElapsed < 0.7) {
        g.rotation.x += dt * (15 * dir)
        g.rotation.y += dt * 19
        g.rotation.z += dt * (10 * dir)
        const rise = Math.min(1, rollElapsed / 0.25)
        const targetY = basePos[1] + 0.72 * rise + Math.sin(t * 9 + (alt ? 1.4 : 0)) * 0.22
        g.position.y += (targetY - g.position.y) * Math.min(1, dt * 11)
        g.position.x = basePos[0] + Math.sin(t * 7 + (alt ? 2 : 0)) * 0.16
      } else {
        const u = Math.min(1, (rollElapsed - 0.7) / 0.8)
        const spinDecay = Math.pow(1 - u, 1.8)
        g.rotation.x += dt * (15 * dir) * spinDecay
        g.rotation.y += dt * 19 * spinDecay
        g.rotation.z += dt * (10 * dir) * spinDecay
        if (u > 0.25) {
          const blend = Math.min(1, Math.pow((u - 0.25) / 0.75, 1.35) * (dt * 15))
          g.rotation.x = lerpAngle(g.rotation.x, rx, blend)
          g.rotation.y = lerpAngle(g.rotation.y, ry, blend)
          g.rotation.z = lerpAngle(g.rotation.z, 0, blend)
        }
        const drop = 0.72 * Math.max(0, 1 - u / 0.72)
        const bounce = u > 0.72 ? Math.abs(Math.sin((u - 0.72) * Math.PI * 3.5)) * 0.16 * (1 - u) : 0
        g.position.y += (basePos[1] + drop + bounce - g.position.y) * Math.min(1, dt * 16)
        g.position.x += (basePos[0] - g.position.x) * Math.min(1, dt * 12)
      }
    } else if (phase === 'bet') {
      const urgency = Math.max(0, Math.min(1, (25 - timer) / 24))
      const speed = 0.85 + urgency * 1.1
      hopPhase.current += dt * speed
      const p = hopPhase.current
      const step = Math.floor(p)
      const c = p % 1
      let hopY = 0
      let faceIdx = step
      if (c < 0.14) {
        hopY = -0.14 * Math.sin((c / 0.14) * Math.PI)
        faceIdx = step
      } else if (c < 0.52) {
        hopY = 0.42 * Math.sin(((c - 0.14) / 0.38) * Math.PI)
        faceIdx = step + 1
      } else if (c < 0.7) {
        hopY = 0.08 * Math.sin(((c - 0.52) / 0.18) * Math.PI)
        faceIdx = step + 1
      } else {
        faceIdx = step + 1
      }
      const f = HOP_FACES[(faceIdx + (alt ? 2 : 0)) % HOP_FACES.length]
      const [rx, ry] = TARGET_ROT[f]
      const rotK = c >= 0.14 && c < 0.52 ? 1 - Math.exp(-10 * dt) : 1 - Math.exp(-16 * dt)
      g.rotation.x = lerpAngle(g.rotation.x, rx, rotK)
      g.rotation.y = lerpAngle(g.rotation.y, ry, rotK)
      g.rotation.z = lerpAngle(g.rotation.z, 0, rotK)
      const targetY = basePos[1] + hopY
      g.position.y += (targetY - g.position.y) * Math.min(1, dt * 16)
      g.position.x += (basePos[0] - g.position.x) * k
    } else {
      const [rx, ry] = TARGET_ROT[v] || [0, 0]
      const elapsed = t - resultStart.current
      const dropBounce = elapsed < 0.35 ? Math.abs(Math.sin(elapsed * Math.PI * 5)) * 0.12 * (1 - elapsed / 0.35) : 0
      const landK = 1 - Math.exp(-20 * dt)
      g.rotation.x = lerpAngle(g.rotation.x, rx, landK)
      g.rotation.y = lerpAngle(g.rotation.y, ry, landK)
      g.rotation.z = lerpAngle(g.rotation.z, 0, landK)
      g.position.y += (basePos[1] + dropBounce - g.position.y) * landK
      g.position.x += (basePos[0] - g.position.x) * landK
    }
  })

  return h('group', { ref, position: basePos },
    h(RoundedBox, { args: [1.32, 1.32, 1.32], radius: 0.2, smoothness: 5 },
      h('meshPhysicalMaterial', {
        color: '#f5f8ff',
        roughness: 0.16,
        metalness: 0.04,
        clearcoat: 0.9,
        clearcoatRoughness: 0.12,
      })),
    FACE_CONFIGS.map((f) => h(PipFace, { key: f.v, ...f })))
}

export default function Die3DScene({ dice, phase, timer = 15 }) {
  return h('div', { className: 'pointer-events-none h-full w-full' },
    h(Canvas, {
      dpr: [1, 2],
      camera: { position: [0, 0, 5.2], fov: 38 },
      gl: { alpha: true, antialias: true },
      style: { background: 'transparent' },
    },
    h('ambientLight', { intensity: 1.05 }),
    h('directionalLight', { position: [4, 6, 5], intensity: 1.85, color: '#ffffff' }),
    h('directionalLight', { position: [-4, 3, 2], intensity: 0.7, color: '#bae6fd' }),
    h('pointLight', { position: [0, -2.5, 2.5], intensity: 2.5, color: '#38bdf8' }),
    h('pointLight', { position: [3, 2, -2], intensity: 1.1, color: '#facc15' }),
    h(DieMesh, { v: dice[0], phase, timer, basePos: [-1.05, -0.05, 0] }),
    h(DieMesh, { v: dice[1], phase, timer, basePos: [1.05, -0.05, 0], alt: true })))
}
