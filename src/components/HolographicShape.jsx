import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, MeshDistortMaterial, ContactShadows } from '@react-three/drei'
import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

function usePointer(active) {
  const pointer = useRef({ x: 0, y: 0 })
  useEffect(() => {
    if (!active) return undefined
    const onMove = (event) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [active])
  return pointer
}

function LiquidBody({
  position,
  scale = 1,
  distort = 0.45,
  speed = 2,
  color,
  emissive,
  opacity = 0.92,
  args = [1, 64, 64],
}) {
  return (
    <Float speed={speed * 0.7} rotationIntensity={0.25} floatIntensity={0.4}>
      <mesh position={position} scale={scale}>
        <sphereGeometry args={args} />
        <MeshDistortMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={0.38}
          distort={distort}
          speed={speed}
          roughness={0.08}
          metalness={0.55}
          clearcoat={1}
          clearcoatRoughness={0.05}
          transparent
          opacity={opacity}
          envMapIntensity={1.4}
        />
      </mesh>
    </Float>
  )
}

function OrbitRing({ radius = 1.6, color = '#5ec8ff', speed = 0.2, tilt = 0.4 }) {
  const ref = useRef()
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.z = state.clock.elapsedTime * speed
    ref.current.rotation.x = tilt + Math.sin(state.clock.elapsedTime * 0.3) * 0.08
  })
  return (
    <mesh ref={ref} rotation={[tilt, 0.2, 0]}>
      <torusGeometry args={[radius, 0.012, 12, 96]} />
      <meshBasicMaterial color={color} transparent opacity={0.45} blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
  )
}

function AccentShape({ position, color, type = 'octa', size = 0.16 }) {
  return (
    <Float speed={1.8} rotationIntensity={0.55} floatIntensity={0.7}>
      <mesh position={position}>
        {type === 'torus' ? (
          <torusGeometry args={[size, size * 0.28, 12, 36]} />
        ) : type === 'icosa' ? (
          <icosahedronGeometry args={[size, 0]} />
        ) : (
          <octahedronGeometry args={[size, 0]} />
        )}
        <meshStandardMaterial
          color={color}
          metalness={0.5}
          roughness={0.22}
          emissive={color}
          emissiveIntensity={0.3}
          transparent
          opacity={0.85}
        />
      </mesh>
    </Float>
  )
}

function SoftDust({ count = 90, color = '#9ec5ff' }) {
  const points = useRef()
  const { geometry, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 7
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5.5
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4
      speeds[i] = 0.12 + Math.random() * 0.28
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return { geometry, speeds }
  }, [count])

  useFrame((_, delta) => {
    if (!points.current) return
    const arr = points.current.geometry.attributes.position.array
    for (let i = 0; i < count; i += 1) {
      const y = i * 3 + 1
      arr[y] += delta * speeds[i]
      if (arr[y] > 2.8) arr[y] = -2.8
    }
    points.current.geometry.attributes.position.needsUpdate = true
    points.current.rotation.y += delta * 0.02
  })

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        size={0.03}
        color={color}
        transparent
        opacity={0.55}
        depthWrite={false}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function LiquidScene({ theme = 'dark' }) {
  const pointer = usePointer(true)
  const rig = useRef()
  const main = useRef()

  const colors = useMemo(() => {
    if (theme === 'ocean') return { main: '#1ec8d8', mid: '#3b82f6', soft: '#67e8f9', dust: '#99f6e4' }
    if (theme === 'ember') return { main: '#ff6b2c', mid: '#f59e0b', soft: '#fdba74', dust: '#fdba74' }
    if (theme === 'light') return { main: '#2563eb', mid: '#7c3aed', soft: '#38bdf8', dust: '#93c5fd' }
    return { main: '#2f6bff', mid: '#6d5cff', soft: '#5ec8ff', dust: '#bfdbfe' }
  }, [theme])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (rig.current) {
      rig.current.rotation.y = THREE.MathUtils.lerp(rig.current.rotation.y, pointer.current.x * 0.55, 0.06)
      rig.current.rotation.x = THREE.MathUtils.lerp(rig.current.rotation.x, pointer.current.y * -0.35, 0.06)
      rig.current.position.x = THREE.MathUtils.lerp(rig.current.position.x, pointer.current.x * 0.35, 0.05)
      rig.current.position.y = THREE.MathUtils.lerp(rig.current.position.y, pointer.current.y * -0.2, 0.05)
    }
    if (main.current) {
      main.current.rotation.z = Math.sin(t * 0.35) * 0.08
    }
  })

  return (
    <>
      <ambientLight intensity={theme === 'light' ? 0.9 : 0.5} />
      <directionalLight position={[4, 5, 3]} intensity={1.3} color="#ffffff" />
      <directionalLight position={[-3, 1, -2]} intensity={0.6} color={colors.mid} />
      <pointLight position={[1.5, 1.2, 2]} intensity={1.2} color={colors.soft} distance={7} />
      <pointLight position={[-1.2, -0.5, 1]} intensity={0.75} color={colors.mid} distance={6} />
      <Environment preset="city" environmentIntensity={0.65} />

      <SoftDust count={100} color={colors.dust} />

      <group ref={rig} scale={0.78}>
        <OrbitRing radius={1.75} color={colors.soft} speed={0.18} tilt={0.55} />
        <OrbitRing radius={2.05} color={colors.mid} speed={-0.12} tilt={1.1} />

        <group ref={main} scale={[1.2, 1.28, 1.05]} rotation={[0.12, -0.3, 0.15]} position={[0.1, 0.05, 0]}>
          <LiquidBody
            position={[0.1, 0, 0]}
            scale={[1.05, 0.95, 1]}
            distort={0.44}
            speed={1.7}
            color={colors.main}
            emissive={colors.mid}
            args={[1, 96, 96]}
          />
        </group>

        <group position={[-0.95, 0.9, 0.35]} rotation={[0.25, 0.35, -0.15]} scale={[0.85, 0.62, 0.68]}>
          <LiquidBody
            position={[0, 0, 0]}
            scale={0.55}
            distort={0.52}
            speed={2.2}
            color={colors.soft}
            emissive={colors.main}
            opacity={0.9}
            args={[1, 64, 64]}
          />
        </group>

        <group position={[0.9, -0.95, 0.2]} scale={[0.38, 0.32, 0.34]}>
          <LiquidBody
            position={[0, 0, 0]}
            scale={0.45}
            distort={0.58}
            speed={2.6}
            color={colors.mid}
            emissive={colors.soft}
            opacity={0.85}
            args={[1, 48, 48]}
          />
        </group>

        <AccentShape position={[-1.45, -0.35, 0.55]} color={colors.main} type="octa" size={0.14} />
        <AccentShape position={[1.35, 0.55, 0.3]} color={colors.soft} type="icosa" size={0.13} />
        <AccentShape position={[0.15, 1.35, -0.2]} color={colors.mid} type="torus" size={0.16} />
        <AccentShape position={[-0.35, -1.35, 0.4]} color={colors.soft} type="icosa" size={0.1} />
      </group>

      <ContactShadows
        position={[0, -2.1, 0]}
        opacity={theme === 'light' ? 0.14 : 0.28}
        scale={14}
        blur={3}
        far={5}
        color="#0f172a"
      />
    </>
  )
}

function Fallback() {
  return <div className="absolute inset-0 bg-transparent" aria-hidden />
}

/**
 * Full-bleed interactive 3D liquid with supporting 3D effects.
 */
export default function HolographicShape({ className = '', theme = 'dark' }) {
  const [reduced, setReduced] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(media.matches)
    const onChange = () => setReduced(media.matches)
    media.addEventListener('change', onChange)
    const timer = window.setTimeout(() => setReady(true), 40)
    return () => {
      media.removeEventListener('change', onChange)
      window.clearTimeout(timer)
    }
  }, [])

  if (reduced || !ready) return <Fallback />

  return (
    <div className={`holo-stage ${className}`} aria-label="Interactive liquid shape">
      <Suspense fallback={<Fallback />}>
        <Canvas
          key={theme}
          dpr={[1, 1.5]}
          camera={{ position: [0.2, 0.1, 5.6], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          style={{ width: '100%', height: '100%', touchAction: 'none' }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0)
            gl.toneMapping = THREE.ACESFilmicToneMapping
            gl.toneMappingExposure = 1.08
          }}
        >
          <LiquidScene theme={theme} />
        </Canvas>
      </Suspense>
    </div>
  )
}
