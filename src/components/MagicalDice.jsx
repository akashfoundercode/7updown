import React, { useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sparkles, Environment } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

const h = React.createElement

const PIP_POS = {
  1: [[0, 0]],
  2: [[-0.26, 0.26], [0.26, -0.26]],
  3: [[-0.26, 0.26], [0, 0], [0.26, -0.26]],
  4: [[-0.26, 0.26], [0.26, 0.26], [-0.26, -0.26], [0.26, -0.26]],
  5: [[-0.26, 0.26], [0.26, 0.26], [0, 0], [-0.26, -0.26], [0.26, -0.26]],
  6: [[-0.26, 0.28], [0.26, 0.28], [-0.26, 0], [0.26, 0], [-0.26, -0.28], [0.26, -0.28]],
}

const FACES = [
  [1, 0, 0], [6, 0, Math.PI],
  [2, 0, -Math.PI / 2], [5, 0, Math.PI / 2],
  [3, -Math.PI / 2, 0], [4, Math.PI / 2, 0],
]

const FACE_ROT = {
  1: [0, 0, 0], 2: [0, -Math.PI / 2, 0],
  3: [Math.PI / 2, 0, 0], 4: [-Math.PI / 2, 0, 0],
  5: [0, Math.PI / 2, 0], 6: [0, Math.PI, 0],
}

function DiceBody() {
  const geo = useMemo(() => {
    const size = 1.0, r = 0.12
    const shape = new THREE.Shape()
    const s = size / 2 - r
    shape.moveTo(-s, -size / 2)
    shape.lineTo(s, -size / 2)
    shape.quadraticCurveTo(size / 2, -size / 2, size / 2, -s)
    shape.lineTo(size / 2, s)
    shape.quadraticCurveTo(size / 2, size / 2, s, size / 2)
    shape.lineTo(-s, size / 2)
    shape.quadraticCurveTo(-size / 2, size / 2, -size / 2, s)
    shape.lineTo(-size / 2, -s)
    shape.quadraticCurveTo(-size / 2, -size / 2, -s, -size / 2)
    const g = new THREE.ExtrudeGeometry(shape, { depth: size, bevelEnabled: true, bevelSegments: 4, steps: 1, bevelSize: r, bevelThickness: r })
    g.center(); g.computeVertexNormals()
    return g
  }, [])
  return h('mesh', { geometry: geo },
    h('meshPhysicalMaterial', { color: '#f0f4ff', roughness: 0.08, metalness: 0.0, clearcoat: 1.0, clearcoatRoughness: 0.05, envMapIntensity: 1.2 })
  )
}

function DieMesh({ position, selfRef }) {
  return h('group', { ref: selfRef, position },
    h(DiceBody),
    FACES.map(([val, frx, fry]) =>
      h('group', { key: val, rotation: [frx, fry, 0] },
        PIP_POS[val].map(([x, y], i) =>
          h('mesh', { key: i, position: [x, y, 0.57] },
            h('sphereGeometry', { args: [0.078, 12, 12] }),
            h('meshStandardMaterial', { color: '#0b2db5', roughness: 0.15, metalness: 0.3 })
          )
        )
      )
    )
  )
}

// Shared orbit group — both dice orbit center together
// phase: 'idle' | 'enter' | 'orbit' | 'land'
function DicePair({ phase, dice }) {
  const orbitRef = useRef()   // the group that rotates around Y axis (orbit)
  const die0Ref = useRef()    // die 0 self-spin
  const die1Ref = useRef()    // die 1 self-spin

  // spring state for enter/land
  const sp = useRef({ y: 4, vy: 0, t: 0, landDone: false })

  useEffect(() => {
    const s = sp.current
    if (phase === 'enter') {
      s.y = 4; s.vy = 0; s.t = 0; s.landDone = false
    }
    if (phase === 'land') {
      s.landDone = false; s.t = 0
    }
    if (phase === 'idle') {
      s.t = 0
    }
  }, [phase])

  useFrame((state, dt) => {
    const s = sp.current
    s.t += dt
    const elapsed = state.clock.elapsedTime

    if (phase === 'idle') {
      // gentle float up/down
      if (orbitRef.current) {
        orbitRef.current.position.y = Math.sin(elapsed * 0.9) * 0.1
        orbitRef.current.rotation.y = 0
      }
      // slow self spin
      if (die0Ref.current) {
        die0Ref.current.rotation.x += dt * 0.18
        die0Ref.current.rotation.y += dt * 0.22
      }
      if (die1Ref.current) {
        die1Ref.current.rotation.x -= dt * 0.15
        die1Ref.current.rotation.y += dt * 0.26
      }
    }

    else if (phase === 'enter') {
      // spring from y=4 to y=0
      s.vy += (0 - s.y) * 9 * dt - s.vy * 5.5 * dt
      s.y += s.vy * dt
      if (orbitRef.current) {
        orbitRef.current.position.y = s.y
        orbitRef.current.rotation.y += dt * 3.0  // spin the orbit group fast
      }
      // fast self tumble
      if (die0Ref.current) {
        die0Ref.current.rotation.x += dt * 4.0
        die0Ref.current.rotation.y += dt * 3.5
      }
      if (die1Ref.current) {
        die1Ref.current.rotation.x -= dt * 3.5
        die1Ref.current.rotation.y += dt * 4.2
      }
    }

    else if (phase === 'orbit') {
      // orbit group spins around Y — both dice go around center
      if (orbitRef.current) {
        orbitRef.current.rotation.y += dt * 2.8   // fast orbital spin
        orbitRef.current.position.y = Math.sin(elapsed * 2.0) * 0.15
      }
      // each die also self-tumbles
      if (die0Ref.current) {
        die0Ref.current.rotation.x += dt * 3.8
        die0Ref.current.rotation.z += dt * 2.2
      }
      if (die1Ref.current) {
        die1Ref.current.rotation.x -= dt * 3.2
        die1Ref.current.rotation.z -= dt * 2.6
      }
    }

    else if (phase === 'land') {
      if (!s.landDone) {
        // spring y to 0
        s.vy += (0 - s.y) * 14 * dt - s.vy * 8 * dt
        s.y += s.vy * dt

        // slow down orbit rotation
        if (orbitRef.current) {
          orbitRef.current.position.y = s.y
          orbitRef.current.rotation.y *= (1 - dt * 4)  // decelerate
        }

        // rotate each die toward its face value
        const t0 = FACE_ROT[dice[0]] || [0, 0, 0]
        const t1 = FACE_ROT[dice[1]] || [0, 0, 0]
        if (die0Ref.current) {
          die0Ref.current.rotation.x += (t0[0] - die0Ref.current.rotation.x) * 5 * dt
          die0Ref.current.rotation.y += (t0[1] - die0Ref.current.rotation.y) * 5 * dt
          die0Ref.current.rotation.z += (t0[2] - die0Ref.current.rotation.z) * 5 * dt
        }
        if (die1Ref.current) {
          die1Ref.current.rotation.x += (t1[0] - die1Ref.current.rotation.x) * 5 * dt
          die1Ref.current.rotation.y += (t1[1] - die1Ref.current.rotation.y) * 5 * dt
          die1Ref.current.rotation.z += (t1[2] - die1Ref.current.rotation.z) * 5 * dt
        }

        if (Math.abs(s.y) < 0.02 && Math.abs(s.vy) < 0.05) {
          s.y = 0; s.vy = 0; s.landDone = true
        }
      } else {
        // gentle float after landing
        if (orbitRef.current) {
          orbitRef.current.position.y = Math.sin(elapsed * 0.9) * 0.08
          orbitRef.current.rotation.y = 0
        }
      }
    }
  })

  // Both dice placed symmetrically — orbit group rotates, they go around center
  return h('group', { ref: orbitRef, position: [0, 4, 0] },
    h(DieMesh, { position: [-0.78, 0, 0], selfRef: die0Ref }),
    h(DieMesh, { position: [0.78, 0, 0], selfRef: die1Ref })
  )
}

function Rings({ active }) {
  const b = useRef(), g = useRef(), pRefs = useRef([])
  const pts = useMemo(() => Array.from({ length: 20 }, (_, i) => ({
    a0: (i / 20) * Math.PI * 2, spd: 0.2 + (i % 5) * 0.03, r: 2.1 + (i % 3) * 0.1,
  })), [])

  useFrame((s, dt) => {
    const spd = active ? 2.8 : 1
    if (b.current) b.current.rotation.z += dt * 0.2 * spd
    if (g.current) g.current.rotation.z -= dt * 0.11 * spd
    pRefs.current.forEach((m, i) => {
      if (!m) return
      const p = pts[i], a = p.a0 + s.clock.elapsedTime * p.spd * spd
      m.position.set(Math.cos(a) * p.r, Math.sin(a) * p.r * 0.4, 0)
    })
  })

  return h('group', { position: [0, 0, -0.7] },
    h('group', { ref: b },
      [2.25, 1.78, 1.32].map((r, i) =>
        h('mesh', { key: i, scale: [r, r * 0.38, 1], rotation: [0.15 + i * 0.1, 0, i * 0.24] },
          h('torusGeometry', { args: [1, i === 0 ? 0.014 : 0.009, 8, 150] }),
          h('meshBasicMaterial', { color: i === 1 ? '#44ddff' : '#1a90ff', transparent: true, opacity: 0.78 - i * 0.12, toneMapped: false })
        )
      )
    ),
    h('group', { ref: g, rotation: [0.28, 0, -0.32] },
      h('mesh', { scale: [2.75, 0.7, 1] },
        h('torusGeometry', { args: [1, 0.012, 8, 200] }),
        h('meshBasicMaterial', { color: '#ffcc44', transparent: true, opacity: 0.85, toneMapped: false })
      )
    ),
    pts.map((_, i) =>
      h('mesh', { key: i, ref: el => { pRefs.current[i] = el } },
        h('sphereGeometry', { args: [i % 4 === 0 ? 0.042 : 0.025, 8, 8] }),
        h('meshBasicMaterial', { color: i % 3 === 0 ? '#fff5b0' : '#ffcc44', toneMapped: false })
      )
    ),
    h(Sparkles, { count: 38, scale: [5.5, 2.8, 1.6], size: 2.4, speed: active ? 0.9 : 0.28, opacity: 0.55, color: '#44ccff' })
  )
}

function useAnimPhase(rolling, dice) {
  const [phase, setPhase] = useState('idle')
  const [displayDice, setDisplayDice] = useState(dice)
  const timers = useRef([])
  const wasRolling = useRef(false)

  useEffect(() => {
    if (rolling && !wasRolling.current) {
      wasRolling.current = true
      timers.current.forEach(clearTimeout)
      setPhase('enter')
      timers.current[0] = setTimeout(() => setPhase('orbit'), 500)
    }
    if (!rolling && wasRolling.current) {
      wasRolling.current = false
      timers.current.forEach(clearTimeout)
      setDisplayDice([...dice])
      setPhase('land')
    }
  }, [rolling, dice])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  return { phase, displayDice }
}

function Scene({ rolling, dice, bloom }) {
  const { phase, displayDice } = useAnimPhase(rolling, dice)

  return h(React.Fragment, null,
    h('ambientLight', { intensity: 0.6 }),
    h('directionalLight', { position: [4, 6, 6], intensity: 1.8, color: '#e8f0ff' }),
    h('directionalLight', { position: [-4, 3, 4], intensity: 1.0, color: '#c0d8ff' }),
    h('pointLight', { position: [0, 0, 4], intensity: 2.0, color: '#ddeeff', distance: 9 }),
    h('pointLight', { position: [0, -1.5, 2], intensity: 2.0, color: '#2288ff', distance: 7 }),
    h('pointLight', { position: [0, 2, 2], intensity: 0.8, color: '#ffe8aa', distance: 6 }),
    h(Environment, { preset: 'night', environmentIntensity: 0.3 }),
    h(Rings, { active: phase === 'enter' || phase === 'orbit' }),
    h(DicePair, { phase, dice: displayDice }),
    bloom && h(EffectComposer, { multisampling: 0 },
      h(Bloom, { intensity: 0.6, luminanceThreshold: 0.85, luminanceSmoothing: 0.9, mipmapBlur: true })
    )
  )
}

export default function MagicalDice({ dice = [1, 6], className = '', bloom = true, rolling = false, ...props }) {
  return h('div', { className: `relative h-56 w-full sm:h-64 md:h-72 ${className}`, ...props },
    h(Canvas, {
      dpr: [1, 1.5],
      shadows: false,
      gl: { alpha: true, antialias: true, powerPreference: 'high-performance' },
      camera: { position: [0, 0.4, 5.0], fov: 42 },
      onCreated: ({ gl }) => gl.setClearColor(0x000000, 0),
    },
      h(Scene, { rolling, dice, bloom })
    )
  )
}
