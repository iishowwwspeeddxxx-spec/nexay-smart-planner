import { Component, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'

const PINK = '#FF2E7E'
const SAGE = '#C7D6CC'
const DEPTH = 0.62
const BAR = 0.34
const STEP = 2.2
const WORD = ['N', 'E', 'X', 'A', 'Y']

// Letter shapes are simple line segments between two points.
// A bar is a box stretched along each segment, so no font file is needed.
const GLYPHS = {
  N: [
    [-0.75, -1.15, -0.75, 1.15],
    [0.75, -1.15, 0.75, 1.15],
    [-0.75, -1.15, 0.75, 1.15],
  ],
  E: [
    [-0.7, -1.15, -0.7, 1.15],
    [-0.7, 1.15, 0.8, 1.15],
    [-0.7, 0, 0.62, 0],
    [-0.7, -1.15, 0.8, -1.15],
  ],
  X: [
    [-0.75, -1.15, 0.75, 1.15],
    [-0.75, 1.15, 0.75, -1.15],
  ],
  A: [
    [-0.8, -1.15, 0, 1.15],
    [0.8, -1.15, 0, 1.15],
    [-0.4, -0.28, 0.4, -0.28],
  ],
  Y: [
    [-0.75, 1.15, 0, 0.05],
    [0.75, 1.15, 0, 0.05],
    [0, -0.02, 0, -1.15],
  ],
}

const SHAPES = [
  { position: [-6.6, 2.1, -2.5], size: 0.42, color: SAGE, speed: 0.5, type: 'box' },
  { position: [6.2, -1.6, -1.5], size: 0.34, color: PINK, speed: 0.7, type: 'box' },
  { position: [0.6, 3.1, -4.2], size: 0.24, color: SAGE, speed: 0.9, type: 'sphere' },
  { position: [-4.6, -2.4, -3.2], size: 0.3, color: PINK, speed: 0.6, type: 'sphere' },
  { position: [5.2, 2.6, -3.8], size: 0.32, color: SAGE, speed: 0.45, type: 'ring' },
  { position: [-1.6, -3.1, -1.8], size: 0.26, color: SAGE, speed: 0.8, type: 'box' },
  { position: [7.4, 0.8, -5], size: 0.22, color: PINK, speed: 0.55, type: 'ring' },
  { position: [-7.6, -0.8, -4.2], size: 0.2, color: PINK, speed: 0.65, type: 'sphere' },
]

const lerp = (a, b, t) => a + (b - a) * t

function Bar({ from, to, thickness = BAR, depth = DEPTH, color, z = 0 }) {
  const [x1, y1] = from
  const [x2, y2] = to
  const length = Math.hypot(x2 - x1, y2 - y1)
  return (
    <mesh position={[(x1 + x2) / 2, (y1 + y2) / 2, z]} rotation={[0, 0, Math.atan2(y2 - y1, x2 - x1)]}>
      <boxGeometry args={[length + thickness, thickness, depth]} />
      <meshStandardMaterial color={color} roughness={0.38} metalness={0.08} />
    </mesh>
  )
}

function Letter({ char, index }) {
  const group = useRef()
  const restX = -STEP * 2 + index * STEP

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    const progress = Math.min(1, Math.max(0, (t - 0.15 - index * 0.12) / 0.9))
    const eased = 1 - Math.pow(1 - progress, 3)

    group.current.position.x = restX
    group.current.position.y = (1 - eased) * 3.2 + Math.sin(t * 0.8 + index) * 0.05
    group.current.position.z = (1 - eased) * -4
    group.current.rotation.x = (1 - eased) * 0.6
    group.current.rotation.z = (1 - eased) * -0.3
    group.current.scale.setScalar(0.62 + 0.38 * eased)
  })

  const segments = GLYPHS[char]

  return (
    <group ref={group}>
      {segments.map((segment, i) => (
        <Bar key={`s${i}`} from={[segment[0], segment[1]]} to={[segment[2], segment[3]]} color={SAGE} z={-DEPTH * 0.55} depth={DEPTH * 0.9} />
      ))}
      {segments.map((segment, i) => (
        <Bar key={`p${i}`} from={[segment[0], segment[1]]} to={[segment[2], segment[3]]} color={PINK} z={0} />
      ))}
    </group>
  )
}

function Word() {
  const group = useRef()
  const { pointer, viewport } = useThree()

  useFrame(() => {
    if (!group.current) return
    // The word is 10.4 units wide at full size. Fit it to 80% of the screen.
    const fit = Math.min(1, (viewport.width * 0.8) / 10.4)
    group.current.scale.setScalar(fit)
    group.current.rotation.y = lerp(group.current.rotation.y, pointer.x * 0.18, 0.06)
    group.current.rotation.x = lerp(group.current.rotation.x, -pointer.y * 0.1, 0.06)
    group.current.position.y = viewport.height < 7 ? 0.9 : 0.15
  })

  return (
    <group ref={group}>
      {WORD.map((char, index) => (
        <Letter key={char} char={char} index={index} />
      ))}
    </group>
  )
}

function Shape({ shape }) {
  const ref = useRef()
  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime * shape.speed
    ref.current.rotation.x = t * 0.8
    ref.current.rotation.y = t * 0.6
    ref.current.position.y = shape.position[1] + Math.sin(t * 1.4) * 0.22
  })

  return (
    <mesh ref={ref} position={shape.position}>
      {shape.type === 'box' && <boxGeometry args={[shape.size, shape.size, shape.size]} />}
      {shape.type === 'sphere' && <sphereGeometry args={[shape.size * 0.8, 24, 24]} />}
      {shape.type === 'ring' && <torusGeometry args={[shape.size, shape.size * 0.22, 16, 48]} />}
      <meshStandardMaterial color={shape.color} roughness={0.45} metalness={0.05} flatShading />
    </mesh>
  )
}

function CameraRig({ zooming }) {
  const { camera } = useThree()
  const start = useRef(false)

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (!start.current) {
      camera.position.set(0, 0.4, 19)
      start.current = true
    }
    const glide = zooming ? -16 : 17 - 6 * Math.min(t / 3.2, 1)
    camera.position.z = lerp(camera.position.z, glide, Math.min(delta * 2.6, 1))
    camera.position.x = lerp(camera.position.x, zooming ? 0 : state.pointer.x * 0.7, 0.04)
    camera.position.y = lerp(camera.position.y, zooming ? 0.2 : 0.4 + state.pointer.y * 0.35, 0.04)
    camera.lookAt(0, 0, 0)
  })

  return null
}

function Scene({ zooming }) {
  return (
    <>
      <color attach="background" args={['#132A1E']} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 8, 9]} intensity={2.1} />
      <directionalLight position={[-7, -3, 5]} intensity={0.8} color={SAGE} />
      <pointLight position={[0, 0, 6]} intensity={45} color={PINK} distance={22} />
      <Suspense fallback={null}>
        <Word />
        {SHAPES.map((shape, index) => (
          <Shape key={index} shape={shape} />
        ))}
        <mesh rotation={[1.35, 0.2, 0]} position={[0, 0.1, -2.6]}>
          <torusGeometry args={[7.1, 0.025, 12, 120]} />
          <meshStandardMaterial color={SAGE} roughness={0.6} />
        </mesh>
      </Suspense>
    </>
  )
}

class SceneBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    // The intro falls back to a static brand screen instead of breaking the app.
  }

  render() {
    if (this.state.failed) return this.props.fallback
    return this.props.children
  }
}

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')))
  } catch {
    return false
  }
}

export default function Intro({ onEnter }) {
  const [supportsWebGL] = useState(hasWebGL)
  const [zooming, setZooming] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const [created, setCreated] = useState(false)
  const touchStart = useRef(null)

  const enter = useCallback(() => {
    if (leaving) return
    setLeaving(true)
    setZooming(true)
    window.setTimeout(() => onEnter(), supportsWebGL ? 900 : 200)
  }, [leaving, onEnter, supportsWebGL])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        enter()
      }
    }
    const onWheel = (event) => {
      if (event.deltaY > 10) enter()
    }
    const onTouchStart = (event) => {
      touchStart.current = event.touches[0]?.clientY ?? null
    }
    const onTouchEnd = (event) => {
      const end = event.changedTouches[0]?.clientY
      if (touchStart.current !== null && end != null && touchStart.current - end > 45) enter()
      touchStart.current = null
    }

    window.addEventListener('keydown', onKey)
    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd)
    }
  }, [enter])

  const fallback = (
    <div className="intro-fallback">
      <div className="brand">NEXAY</div>
      <p className="intro-tagline">Smart study planning made effortless</p>
      <button type="button" className="btn" onClick={enter}>
        Enter Planner
      </button>
    </div>
  )

  if (!supportsWebGL) return fallback

  return (
    <div className={`intro ${leaving ? 'entering' : ''}`}>
      <SceneBoundary fallback={fallback}>
        <Canvas
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
          camera={{ position: [0, 0.4, 19], fov: 45, near: 0.1, far: 100 }}
          onCreated={() => setCreated(true)}
        >
          <CameraRig zooming={zooming} />
          <Scene zooming={zooming} />
        </Canvas>
      </SceneBoundary>

      {!created ? (
        <div className="intro-loader">
          <span className="pulse" />
          Loading NEXAY
        </div>
      ) : null}

      <button type="button" className="intro-skip" onClick={enter}>
        Skip intro
      </button>

      <div className="intro-overlay">
        <p className="intro-tagline">Smart study planning made effortless</p>
        <button type="button" className="btn" onClick={enter} disabled={leaving}>
          Enter Planner
        </button>
        <span className="intro-hint">or scroll down</span>
      </div>
    </div>
  )
}
