import { useMemo, useRef, type MutableRefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

type SceneProps = {
  reducedMotion: boolean
  isMobile: boolean
  progressRef: MutableRefObject<number>
}

function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const smooth = (v: number) => {
  const t = clamp01(v)
  return t * t * (3 - 2 * t)
}

type CardData = {
  scatter: [number, number, number]
  scatterRot: [number, number, number]
  queue: [number, number, number]
  output: [number, number, number]
  accent: THREE.Color
}

const AMBER = new THREE.Color('#f59e0b')
const CYAN = new THREE.Color('#22d3ee')
const GREEN = new THREE.Color('#34d399')

function buildCards(count: number): CardData[] {
  const rand = mulberry32(20261211)
  return Array.from({ length: count }, (_, i) => {
    const row = Math.floor(i / 2)
    const col = i % 2
    const y = 1.56 - row * 0.52
    return {
      scatter: [(rand() - 0.5) * 8.4, (rand() - 0.5) * 4.4, -1.6 + rand() * 2.8],
      scatterRot: [(rand() - 0.5) * 1.1, (rand() - 0.5) * 1.3, (rand() - 0.5) * 0.9],
      queue: [-5.1 + (i % 7) * 0.56, -2.08 + Math.floor(i / 7) * 0.4 + (i % 3) * 0.04, -0.2 + (i % 7) * 0.12],
      output: [3.05 - col * 0.28, y, 0.05 + col * 0.22],
      accent: AMBER.clone(),
    }
  })
}

function TaskCards({
  cards,
  progress,
  reducedMotion,
}: {
  cards: CardData[]
  progress: MutableRefObject<number>
  reducedMotion: boolean
}) {
  const group = useRef<THREE.Group>(null)
  const tmpColor = useMemo(() => new THREE.Color(), [])

  useFrame((state) => {
    if (!group.current) return
    const p = progress.current
    const t = state.clock.elapsedTime
    group.current.children.forEach((child, i) => {
      const card = cards[i]
      if (!card) return
      const t1 = smooth((p - 0.04 - i * 0.014) / 0.34)
      const t2 = smooth((p - 0.52 - i * 0.014) / 0.34)

      const x1 = THREE.MathUtils.lerp(card.scatter[0], card.queue[0], t1)
      const y1 = THREE.MathUtils.lerp(card.scatter[1], card.queue[1], t1)
      const z1 = THREE.MathUtils.lerp(card.scatter[2], card.queue[2], t1)

      const x = THREE.MathUtils.lerp(x1, card.output[0], t2)
      const yBase = THREE.MathUtils.lerp(y1, card.output[1], t2)
      const z = THREE.MathUtils.lerp(z1, card.output[2], t2) + Math.sin(t2 * Math.PI) * 0.35
      const floatY = reducedMotion ? 0 : Math.sin(t * 0.8 + i * 1.7) * 0.055 * (1 - t2 * 0.6)

      child.position.set(x, yBase + floatY, z)
      child.rotation.set(
        card.scatterRot[0] * (1 - t1),
        card.scatterRot[1] * (1 - t1) + Math.sin(t2 * Math.PI) * 0.35,
        card.scatterRot[2] * (1 - t1),
      )

      const stripe = child.children[1] as THREE.Mesh | undefined
      if (stripe) {
        const mat = stripe.material as THREE.MeshStandardMaterial
        tmpColor.copy(AMBER).lerp(CYAN, t1).lerp(GREEN, t2)
        mat.emissive.copy(tmpColor)
        mat.emissiveIntensity = 1.15 + t2 * 1.1
      }
      const check = child.children[4] as THREE.Group | undefined
      if (check) {
        const s = Math.max(t2, 0.0001)
        check.scale.setScalar(s)
        check.visible = t2 > 0.03
      }
    })
  })

  return (
    <group ref={group}>
      {cards.map((_, i) => (
        <group key={i}>
          <mesh>
            <boxGeometry args={[0.92, 0.62, 0.05]} />
            <meshStandardMaterial color="#16283f" emissive="#0a1830" emissiveIntensity={0.4} metalness={0.3} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.2, 0.032]}>
            <boxGeometry args={[0.8, 0.07, 0.012]} />
            <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.7} roughness={0.4} />
          </mesh>
          <mesh position={[-0.08, 0.02, 0.032]}>
            <boxGeometry args={[0.62, 0.045, 0.012]} />
            <meshStandardMaterial color="#33507a" emissive="#1d3a5f" emissiveIntensity={0.5} roughness={0.5} />
          </mesh>
          <mesh position={[-0.16, -0.12, 0.032]}>
            <boxGeometry args={[0.46, 0.045, 0.012]} />
            <meshStandardMaterial color="#2a4568" emissive="#16283f" emissiveIntensity={0.5} roughness={0.5} />
          </mesh>
          <group position={[0.3, -0.18, 0.04]} visible={false}>
            <mesh position={[-0.045, -0.01, 0]} rotation={[0, 0, -0.7]}>
              <boxGeometry args={[0.09, 0.028, 0.012]} />
              <meshStandardMaterial color="#34d399" emissive="#34d399" emissiveIntensity={1.6} />
            </mesh>
            <mesh position={[0.03, 0.025, 0]} rotation={[0, 0, 0.65]}>
              <boxGeometry args={[0.16, 0.028, 0.012]} />
              <meshStandardMaterial color="#34d399" emissive="#34d399" emissiveIntensity={1.6} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  )
}

function ProcessingRing({
  progress,
  reducedMotion,
}: {
  progress: MutableRefObject<number>
  reducedMotion: boolean
}) {
  const ring = useRef<THREE.Group>(null)
  const core = useRef<THREE.Mesh>(null)
  const glow = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    const p = progress.current
    const t = state.clock.elapsedTime
    const processing = smooth((p - 0.3) / 0.25) * (1 - smooth((p - 0.85) / 0.15) * 0.45)
    if (ring.current && !reducedMotion) {
      ring.current.rotation.z += delta * (0.15 + processing * 0.9)
      ring.current.rotation.x = Math.sin(t * 0.3) * 0.08
    }
    if (core.current) {
      const pulse = reducedMotion ? 1 : 1 + Math.sin(t * 2.2) * 0.07 * (0.4 + processing)
      core.current.scale.setScalar(pulse)
      if (!reducedMotion) core.current.rotation.y += delta * (0.3 + processing * 1.4)
    }
    if (glow.current) {
      const mat = glow.current.material as THREE.MeshBasicMaterial
      mat.opacity = 0.05 + processing * 0.3
    }
  })

  return (
    <group position={[0, 0.05, 0]}>
      <group ref={ring}>
        <mesh>
          <torusGeometry args={[1.15, 0.05, 20, 90]} />
          <meshStandardMaterial color="#164e63" emissive="#0ea5e9" emissiveIntensity={0.55} metalness={0.7} roughness={0.25} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 3]}>
          <torusGeometry args={[1.38, 0.018, 12, 90]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.4} />
        </mesh>
        {[0, 1, 2, 3].map((i) => {
          const a = (i / 4) * Math.PI * 2
          return (
            <mesh key={i} position={[Math.cos(a) * 1.15, Math.sin(a) * 1.15, 0]}>
              <sphereGeometry args={[0.075, 16, 16]} />
              <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.8} roughness={0.3} />
            </mesh>
          )
        })}
      </group>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.46, 1]} />
        <meshStandardMaterial color="#0ea5e9" emissive="#0369a1" emissiveIntensity={1.0} metalness={0.55} roughness={0.18} flatShading />
      </mesh>
      <mesh ref={glow}>
        <circleGeometry args={[1.0, 40]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.06} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

function Particles({ count, reducedMotion }: { count: number; reducedMotion: boolean }) {
  const ref = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    const rand = mulberry32(77)
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (rand() - 0.5) * 16
      arr[i * 3 + 1] = (rand() - 0.5) * 8
      arr[i * 3 + 2] = -4 + rand() * 5
    }
    return arr
  }, [count])

  useFrame((_, delta) => {
    if (ref.current && !reducedMotion) ref.current.rotation.y += delta * 0.012
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#7dd3fc" transparent opacity={0.5} sizeAttenuation depthWrite={false} />
    </points>
  )
}

function FloorGrid() {
  const ref = useRef<THREE.GridHelper>(null)
  useMemo(() => {
    if (ref.current) {
      const mat = ref.current.material as THREE.Material
      mat.transparent = true
      mat.opacity = 0.16
    }
  }, [])
  return <gridHelper ref={ref} args={[34, 34, '#155e75', '#0b2a3d']} position={[0, -2.7, -1]} />
}

function CameraRig({
  progress,
  reducedMotion,
  isMobile,
}: {
  progress: MutableRefObject<number>
  reducedMotion: boolean
  isMobile: boolean
}) {
  const smoothP = useRef(0)
  useFrame((state) => {
    smoothP.current = THREE.MathUtils.lerp(smoothP.current, progress.current, 0.07)
    const p = smoothP.current
    const baseZ = isMobile ? 11.4 : 9.8
    const z = baseZ - Math.sin(p * Math.PI) * 2.3 - p * 0.7
    const x = 0.2 - p * 0.5 + (reducedMotion ? 0 : state.pointer.x * 0.3)
    const y = 0.55 - Math.sin(p * Math.PI) * 0.35 + (reducedMotion ? 0 : state.pointer.y * 0.18)
    state.camera.position.set(x, y, z)
    state.camera.lookAt(0, 0, 0)
  })
  return null
}

function SceneContent({ reducedMotion, isMobile, progressRef }: SceneProps) {
  const { size } = useThree()
  const aspect = size.height > 0 ? size.width / size.height : 1.78
  const scale = isMobile ? 0.72 : aspect < 1.25 ? 0.88 : 1
  const offsetX = isMobile ? 0 : aspect >= 1.25 ? 1.55 : 0.7
  const cards = useMemo(() => buildCards(isMobile ? 10 : 14), [isMobile])
  return (
    <>
      <fog attach="fog" args={['#05070d', 11, 26]} />
      <ambientLight intensity={0.8} />
      <pointLight position={[5, 4, 6]} intensity={60} color="#38bdf8" />
      <pointLight position={[-3, -0.5, 4.5]} intensity={34} color="#bae6fd" />
      <pointLight position={[-6, -2, 4]} intensity={30} color="#f59e0b" />
      <pointLight position={[0, 3, -4]} intensity={20} color="#34d399" />
      <group scale={scale} position={[offsetX, isMobile ? 0.9 : 0, 0]}>
        <TaskCards cards={cards} progress={progressRef} reducedMotion={reducedMotion} />
        <ProcessingRing progress={progressRef} reducedMotion={reducedMotion} />
      </group>
      <FloorGrid />
      <Particles count={isMobile ? 260 : 520} reducedMotion={reducedMotion} />
      <CameraRig progress={progressRef} reducedMotion={reducedMotion} isMobile={isMobile} />
    </>
  )
}

export default function Scene3D(props: SceneProps) {
  return (
    <Canvas
      dpr={props.isMobile ? [1, 1.5] : [1, 1.85]}
      camera={{ position: [-0.7, 0.55, 9.8], fov: 46, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
      aria-hidden="true"
    >
      <SceneContent {...props} />
    </Canvas>
  )
}
