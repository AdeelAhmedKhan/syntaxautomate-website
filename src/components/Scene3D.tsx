import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Html } from '@react-three/drei'
import * as THREE from 'three'

type SceneProps = {
  reducedMotion: boolean
  isMobile: boolean
}

const NODE_LABELS = ['Agent', 'RAG', 'Voice', 'Data', 'API', 'Ops']

function Particles({ count, reducedMotion }: { count: number; reducedMotion: boolean }) {
  const ref = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const radius = 4 + Math.random() * 9
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.62
      arr[i * 3 + 2] = radius * Math.cos(phi) - 2
    }
    return arr
  }, [count])

  useFrame((state, delta) => {
    if (!ref.current || reducedMotion) return
    ref.current.rotation.y += delta * 0.016
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.06
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#7dd3fc"
        transparent
        opacity={0.65}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

function OrbitRing({
  radius,
  tilt,
  speed,
  color,
  nodes,
  reducedMotion,
}: {
  radius: number
  tilt: [number, number, number]
  speed: number
  color: string
  nodes: number
  reducedMotion: boolean
}) {
  const group = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (!group.current || reducedMotion) return
    group.current.rotation.z += delta * speed
  })

  const nodePositions = useMemo(
    () =>
      Array.from({ length: nodes }, (_, i) => {
        const angle = (i / nodes) * Math.PI * 2
        return [Math.cos(angle) * radius, Math.sin(angle) * radius, 0] as const
      }),
    [nodes, radius],
  )

  return (
    <group rotation={tilt}>
      <mesh>
        <torusGeometry args={[radius, 0.008, 8, 128]} />
        <meshBasicMaterial color={color} transparent opacity={0.38} />
      </mesh>
      <group ref={group}>
        {nodePositions.map((pos, i) => (
          <group key={i} position={[pos[0], pos[1], pos[2]]}>
            <mesh>
              <sphereGeometry args={[0.07, 20, 20]} />
              <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={1.6}
                roughness={0.25}
              />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.13, 16, 16]} />
              <meshBasicMaterial color={color} transparent opacity={0.14} depthWrite={false} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  )
}

function Core({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null)
  const inner = useRef<THREE.Mesh>(null)
  const shell = useRef<THREE.Mesh>(null)
  const { pointer } = useThree()

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const scroll = typeof window !== 'undefined' ? window.scrollY : 0
    const scrollFactor = Math.min(scroll / 900, 1)

    if (group.current) {
      const targetX = reducedMotion ? 0 : pointer.y * -0.22 + scrollFactor * 0.5
      const targetY = reducedMotion ? 0 : pointer.x * 0.32
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetX, 0.045)
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetY, 0.045)
      group.current.position.y = Math.sin(t * 0.7) * 0.08
      const scale = 1 + scrollFactor * 0.12
      group.current.scale.setScalar(scale)
    }

    if (inner.current && !reducedMotion) {
      inner.current.rotation.y += delta * 0.22
      inner.current.rotation.x += delta * 0.09
      const pulse = 1 + Math.sin(t * 1.6) * 0.035
      inner.current.scale.setScalar(pulse)
    }

    if (shell.current && !reducedMotion) {
      shell.current.rotation.y -= delta * 0.07
      shell.current.rotation.z += delta * 0.03
    }
  })

  return (
    <group ref={group}>
      {/* Inner core */}
      <mesh ref={inner}>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshStandardMaterial
          color="#0ea5e9"
          emissive="#0369a1"
          emissiveIntensity={0.9}
          roughness={0.18}
          metalness={0.55}
          flatShading
        />
      </mesh>

      {/* Wire shell */}
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.45, 1]} />
        <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.32} />
      </mesh>

      {/* Soft glow */}
      <mesh>
        <sphereGeometry args={[1.75, 32, 32]} />
        <meshBasicMaterial color="#2563eb" transparent opacity={0.07} depthWrite={false} />
      </mesh>

      <OrbitRing radius={2.15} tilt={[Math.PI / 2.4, 0, 0.3]} speed={0.25} color="#22d3ee" nodes={3} reducedMotion={reducedMotion} />
      <OrbitRing radius={2.55} tilt={[Math.PI / 1.8, 0.4, -0.2]} speed={-0.16} color="#a78bfa" nodes={3} reducedMotion={reducedMotion} />
      <OrbitRing radius={2.95} tilt={[Math.PI / 2.1, -0.5, 0.6]} speed={0.1} color="#34d399" nodes={2} reducedMotion={reducedMotion} />

      {/* Floating shards */}
      {[
        [-2.6, 1.4, -0.6, 0.16, '#22d3ee'],
        [2.8, 1.1, -0.4, 0.13, '#a78bfa'],
        [2.4, -1.5, 0.4, 0.18, '#38bdf8'],
        [-2.9, -1.2, 0.2, 0.12, '#34d399'],
        [0.4, 2.4, -1.2, 0.1, '#f472b6'],
      ].map(([x, y, z, s, color], i) => (
        <Float key={i} speed={reducedMotion ? 0 : 1.6} rotationIntensity={reducedMotion ? 0 : 1.4} floatIntensity={reducedMotion ? 0 : 1.1}>
          <mesh position={[x as number, y as number, z as number]}>
            <octahedronGeometry args={[s as number, 0]} />
            <meshStandardMaterial
              color={color as string}
              emissive={color as string}
              emissiveIntensity={0.7}
              roughness={0.2}
              metalness={0.4}
              flatShading
            />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

function CameraRig({ reducedMotion }: { reducedMotion: boolean }) {
  useFrame((state) => {
    const scroll = typeof window !== 'undefined' ? window.scrollY : 0
    const factor = Math.min(scroll / 1100, 1)
    const targetZ = 7.2 - factor * 1.5
    const targetY = factor * 0.55
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.04)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.04)
    if (!reducedMotion) {
      state.camera.position.x = THREE.MathUtils.lerp(
        state.camera.position.x,
        state.pointer.x * 0.35,
        0.03,
      )
    }
    state.camera.lookAt(0, 0, 0)
  })
  return null
}

function NodeLabels({ show }: { show: boolean }) {
  if (!show) return null
  const positions: Array<[number, number, number]> = [
    [2.2, 0.55, 0],
    [2.25, -0.5, 0],
    [1.85, -1.55, 0],
    [-0.5, -2.15, 0],
    [1.85, 1.8, 0],
    [-2.2, 1.85, 0],
  ]
  return (
    <>
      {NODE_LABELS.map((label, i) => (
        <Html
          key={label}
          position={positions[i]}
          center
          distanceFactor={9}
          occlude={false}
          zIndexRange={[1, 0]}
          style={{ pointerEvents: 'none' }}
        >
          <span className="scene-label">{label}</span>
        </Html>
      ))}
    </>
  )
}

function SceneContent({ reducedMotion, isMobile }: SceneProps) {
  const { size } = useThree()
  const aspect = size.height > 0 ? size.width / size.height : 1.78
  const offsetX = isMobile ? 0 : aspect >= 1.55 ? 1.45 : aspect >= 1.25 ? 0.85 : 0.35
  const showLabels = !isMobile && aspect >= 1.25
  return (
    <>
      <fog attach="fog" args={['#05070d', 9, 22]} />
      <ambientLight intensity={0.55} />
      <pointLight position={[5, 4, 5]} intensity={55} color="#38bdf8" />
      <pointLight position={[-5, -3, 4]} intensity={38} color="#8b5cf6" />
      <pointLight position={[0, 3, -4]} intensity={22} color="#34d399" />
      <group position={[offsetX, 0, 0]}>
        <Core reducedMotion={reducedMotion} />
        <NodeLabels show={showLabels} />
      </group>
      <Particles count={isMobile ? 420 : 1100} reducedMotion={reducedMotion} />
      <CameraRig reducedMotion={reducedMotion} />
    </>
  )
}

export default function Scene3D({ reducedMotion, isMobile }: SceneProps) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.5] : [1, 1.85]}
      camera={{ position: [0, 0, 7.2], fov: 46, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
      aria-hidden="true"
    >
      <SceneContent reducedMotion={reducedMotion} isMobile={isMobile} />
    </Canvas>
  )
}
