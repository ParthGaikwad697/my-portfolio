import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Float, RoundedBox } from '@react-three/drei'
import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

function usePointer() {
  const pointer = useRef({ x: 0, y: 0 })
  useEffect(() => {
    const onMove = (event) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])
  return pointer
}

function makeGlowTexture(stops) {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 64
  const ctx = canvas.getContext('2d')
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  stops.forEach(([stop, color]) => g.addColorStop(stop, color))
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 64, 64)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function ParticlePoints({
  count,
  color,
  size,
  opacity = 0.7,
  map,
  spread = [10, 7, 6],
  rise = 0.35,
  additive = true,
}) {
  const points = useRef()
  const { geometry, speeds, drifts } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    const drifts = new Float32Array(count)
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * spread[0]
      positions[i * 3 + 1] = (Math.random() - 0.5) * spread[1]
      positions[i * 3 + 2] = (Math.random() - 0.5) * spread[2]
      speeds[i] = 0.2 + Math.random() * 0.9
      drifts[i] = (Math.random() - 0.5) * 0.5
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return { geometry, speeds, drifts }
  }, [count, spread])

  useFrame((state, delta) => {
    if (!points.current) return
    const arr = points.current.geometry.attributes.position.array
    const t = state.clock.elapsedTime
    for (let i = 0; i < count; i += 1) {
      const ix = i * 3
      const iy = ix + 1
      arr[iy] += delta * speeds[i] * rise
      arr[ix] += Math.sin(t * 1.6 + i) * drifts[i] * delta
      if (arr[iy] > spread[1] * 0.55) {
        arr[iy] = -spread[1] * 0.55
        arr[ix] = (Math.random() - 0.5) * spread[0]
      }
    }
    points.current.geometry.attributes.position.needsUpdate = true
    points.current.rotation.y += delta * 0.015
  })

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        map={map}
        size={size}
        color={color}
        transparent
        opacity={opacity}
        depthWrite={false}
        sizeAttenuation
        blending={additive ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </points>
  )
}

function StarField({ count = 380 }) {
  const map = useMemo(
    () =>
      makeGlowTexture([
        [0, 'rgba(255,255,255,1)'],
        [0.3, 'rgba(220,235,255,0.7)'],
        [0.6, 'rgba(150,180,255,0.2)'],
        [1, 'rgba(0,0,0,0)'],
      ]),
    [],
  )
  const points = useRef()
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 16
      positions[i * 3 + 1] = (Math.random() - 0.5) * 11
      positions[i * 3 + 2] = -1.5 - Math.random() * 7
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geo
  }, [count])

  useFrame((state) => {
    if (!points.current) return
    points.current.rotation.z = state.clock.elapsedTime * 0.01
    points.current.material.opacity = 0.55 + Math.sin(state.clock.elapsedTime * 1.3) * 0.2
  })

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        map={map}
        size={0.06}
        color="#dce8ff"
        transparent
        opacity={0.75}
        depthWrite={false}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function FireCore() {
  const group = useRef()
  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    group.current.position.y = -1 + Math.sin(t * 2.1) * 0.06
    group.current.scale.setScalar(0.95 + Math.sin(t * 3.2) * 0.08)
  })
  return (
    <group ref={group} position={[1.2, -1, 0.15]}>
      <mesh>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshBasicMaterial color="#ffb347" transparent opacity={0.4} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.36, 16, 16]} />
        <meshBasicMaterial color="#ff5a1f" transparent opacity={0.2} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <pointLight color="#ff6a2a" intensity={1.5} distance={4.2} decay={2} />
    </group>
  )
}

function FloatingShape({ position, rotation, color, type = 'box', size = 0.28 }) {
  return (
    <Float speed={1.8} rotationIntensity={0.5} floatIntensity={0.65}>
      <mesh position={position} rotation={rotation}>
        {type === 'sphere' ? (
          <sphereGeometry args={[size, 20, 20]} />
        ) : type === 'octa' ? (
          <octahedronGeometry args={[size, 0]} />
        ) : type === 'torus' ? (
          <torusGeometry args={[size, size * 0.28, 12, 32]} />
        ) : (
          <boxGeometry args={[size, size, size]} />
        )}
        <meshStandardMaterial
          color={color}
          metalness={0.35}
          roughness={0.25}
          emissive={color}
          emissiveIntensity={0.25}
          transparent
          opacity={0.9}
        />
      </mesh>
    </Float>
  )
}

function CrmBoard({ position, rotation }) {
  return (
    <Float speed={1.25} rotationIntensity={0.18} floatIntensity={0.32}>
      <group position={position} rotation={rotation}>
        <RoundedBox args={[2.2, 1.5, 0.08]} radius={0.06} smoothness={4}>
          <meshStandardMaterial color="#1a2438" metalness={0.25} roughness={0.35} />
        </RoundedBox>
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[2.02, 1.34]} />
          <meshStandardMaterial color="#0f172a" metalness={0.1} roughness={0.4} />
        </mesh>
        <mesh position={[-0.74, 0, 0.05]}>
          <planeGeometry args={[0.44, 1.22]} />
          <meshBasicMaterial color="#172554" />
        </mesh>
        <mesh position={[-0.04, 0.4, 0.055]}>
          <planeGeometry args={[0.58, 0.3]} />
          <meshBasicMaterial color="#ff5a1f" />
        </mesh>
        <mesh position={[0.62, 0.4, 0.055]}>
          <planeGeometry args={[0.58, 0.3]} />
          <meshBasicMaterial color="#2dd4bf" />
        </mesh>
        {[-0.02, -0.28, -0.52].map((y, i) => (
          <mesh key={y} position={[0.3, y, 0.055]}>
            <planeGeometry args={[1.08, 0.13]} />
            <meshBasicMaterial color={i === 0 ? '#1e3a5f' : '#1e293b'} />
          </mesh>
        ))}
      </group>
    </Float>
  )
}

function MarketingCard({ position, rotation }) {
  return (
    <Float speed={1.55} rotationIntensity={0.22} floatIntensity={0.4}>
      <group position={position} rotation={rotation}>
        <RoundedBox args={[1.4, 1.78, 0.07]} radius={0.05} smoothness={4}>
          <meshStandardMaterial color="#1a2438" metalness={0.2} roughness={0.32} />
        </RoundedBox>
        <mesh position={[0, 0.38, 0.04]}>
          <planeGeometry args={[1.18, 0.74]} />
          <meshBasicMaterial color="#ff5a1f" />
        </mesh>
        <mesh position={[0, -0.18, 0.045]}>
          <planeGeometry args={[0.92, 0.1]} />
          <meshBasicMaterial color="#e2e8f0" />
        </mesh>
        <mesh position={[0, -0.38, 0.045]}>
          <planeGeometry args={[0.78, 0.07]} />
          <meshBasicMaterial color="#64748b" />
        </mesh>
        <mesh position={[0, -0.62, 0.045]}>
          <planeGeometry args={[0.58, 0.17]} />
          <meshBasicMaterial color="#2dd4bf" />
        </mesh>
      </group>
    </Float>
  )
}

function LeadChip({ position, rotation, color }) {
  return (
    <Float speed={1.9} rotationIntensity={0.3} floatIntensity={0.5}>
      <group position={position} rotation={rotation}>
        <RoundedBox args={[1, 0.4, 0.06]} radius={0.04} smoothness={4}>
          <meshStandardMaterial color="#1a2438" metalness={0.25} roughness={0.28} />
        </RoundedBox>
        <mesh position={[-0.3, 0, 0.035]}>
          <circleGeometry args={[0.09, 16]} />
          <meshBasicMaterial color={color} />
        </mesh>
        <mesh position={[0.14, 0.05, 0.035]}>
          <planeGeometry args={[0.44, 0.06]} />
          <meshBasicMaterial color="#94a3b8" />
        </mesh>
        <mesh position={[0.1, -0.08, 0.035]}>
          <planeGeometry args={[0.36, 0.05]} />
          <meshBasicMaterial color="#475569" />
        </mesh>
      </group>
    </Float>
  )
}

function AccentOrb({ pointer }) {
  const mesh = useRef()
  useFrame((state) => {
    if (!mesh.current) return
    const t = state.clock.elapsedTime
    mesh.current.rotation.y = t * 0.25
    mesh.current.rotation.x = t * 0.12
    mesh.current.position.x = THREE.MathUtils.lerp(mesh.current.position.x, 0.15 + pointer.current.x * 0.28, 0.05)
    mesh.current.position.y = THREE.MathUtils.lerp(mesh.current.position.y, -0.05 + pointer.current.y * -0.16, 0.05)
  })
  return (
    <mesh ref={mesh} scale={0.36}>
      <icosahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color="#2dd4bf"
        metalness={0.45}
        roughness={0.25}
        emissive="#2dd4bf"
        emissiveIntensity={0.35}
      />
    </mesh>
  )
}

function SoftRing({ position, color, speed = 0.15 }) {
  const ref = useRef()
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.z = state.clock.elapsedTime * speed
  })
  return (
    <mesh ref={ref} position={position} rotation={[Math.PI / 2.4, 0.2, 0]}>
      <torusGeometry args={[1.35, 0.012, 12, 72]} />
      <meshBasicMaterial color={color} transparent opacity={0.4} blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
  )
}

const SCENE_THEME = {
  dark: { bg: '#070b16', ambient: 0.48, dust: '#9ec5ff', dustOpacity: 0.45, fireOpacity: 0.85, stars: true, shadow: '#020617', shadowOpacity: 0.5 },
  light: { bg: '#e8edf5', ambient: 0.85, dust: '#64748b', dustOpacity: 0.35, fireOpacity: 0.55, stars: false, shadow: '#64748b', shadowOpacity: 0.28 },
  ocean: { bg: '#041f28', ambient: 0.55, dust: '#67e8f9', dustOpacity: 0.5, fireOpacity: 0.45, stars: true, shadow: '#02141a', shadowOpacity: 0.48 },
  ember: { bg: '#140c09', ambient: 0.5, dust: '#fdba74', dustOpacity: 0.42, fireOpacity: 0.95, stars: true, shadow: '#0a0604', shadowOpacity: 0.55 },
}

function SceneContents({ theme = 'dark' }) {
  const pointer = usePointer()
  const rig = useRef()
  const look = SCENE_THEME[theme] || SCENE_THEME.dark
  const bg = look.bg
  const isLight = theme === 'light'
  const emberMap = useMemo(
    () =>
      makeGlowTexture([
        [0, 'rgba(255,250,220,1)'],
        [0.25, 'rgba(255,140,40,0.9)'],
        [0.6, 'rgba(255,50,10,0.3)'],
        [1, 'rgba(0,0,0,0)'],
      ]),
    [],
  )
  const dustMap = useMemo(
    () =>
      makeGlowTexture([
        [0, 'rgba(210,230,255,0.95)'],
        [0.45, 'rgba(150,180,220,0.3)'],
        [1, 'rgba(0,0,0,0)'],
      ]),
    [],
  )

  useFrame(() => {
    if (!rig.current) return
    rig.current.rotation.y = THREE.MathUtils.lerp(rig.current.rotation.y, pointer.current.x * 0.22, 0.04)
    rig.current.rotation.x = THREE.MathUtils.lerp(rig.current.rotation.x, pointer.current.y * -0.1, 0.04)
  })

  return (
    <>
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[bg, 7, 15]} />
      <ambientLight intensity={look.ambient} />
      <directionalLight position={[4, 5, 3]} intensity={isLight ? 1.15 : 1} color="#ffffff" />
      <directionalLight position={[-3, 2, -1]} intensity={isLight ? 0.4 : 0.55} color="#ff5a1f" />
      <pointLight position={[1.5, 1.2, 2]} intensity={0.55} color={theme === 'ocean' ? '#38bdf8' : '#2dd4bf'} />

      {look.stars ? <StarField count={theme === 'ember' ? 320 : 400} /> : null}
      <ParticlePoints
        count={isLight ? 120 : 180}
        color={look.dust}
        size={0.04}
        opacity={look.dustOpacity}
        map={dustMap}
        rise={0.28}
      />
      <ParticlePoints
        count={theme === 'ember' ? 190 : isLight ? 90 : 150}
        color={theme === 'ocean' ? '#2dd4bf' : '#ff7a3a'}
        size={0.085}
        opacity={look.fireOpacity}
        map={emberMap}
        spread={[8, 6, 5]}
        rise={0.75}
      />
      <FireCore />

      <group ref={rig}>
        <SoftRing position={[0.2, 0.05, -0.6]} color="#ff5a1f" speed={0.18} />
        <SoftRing position={[0.35, -0.15, -0.9]} color="#2dd4bf" speed={-0.12} />
        <CrmBoard position={[0.25, 0.12, 0]} rotation={[0.12, -0.3, 0.04]} />
        <MarketingCard position={[-1.55, 0.28, 0.5]} rotation={[0.1, 0.48, -0.06]} />
        <LeadChip position={[1.55, 0.9, 0.55]} rotation={[-0.1, -0.35, 0.08]} color="#ff5a1f" />
        <LeadChip position={[1.35, -0.5, 0.7]} rotation={[0.12, -0.25, -0.05]} color="#2dd4bf" />
        <FloatingShape position={[-0.9, 1.15, 0.7]} rotation={[0.4, 0.2, 0.3]} color="#ff5a1f" type="octa" size={0.22} />
        <FloatingShape position={[1.9, 0.15, 0.2]} rotation={[0.2, 0.5, 0]} color="#60a5fa" type="torus" size={0.2} />
        <FloatingShape position={[-1.9, -0.7, 0.4]} rotation={[0.5, 0.1, 0.4]} color="#2dd4bf" type="sphere" size={0.16} />
        <FloatingShape position={[0.8, -1.1, 0.5]} rotation={[0.3, 0.6, 0.1]} color="#ffb347" type="box" size={0.18} />
        <AccentOrb pointer={pointer} />
      </group>
      <ContactShadows
        position={[0, -1.25, 0]}
        opacity={look.shadowOpacity}
        scale={12}
        blur={2.6}
        far={4.8}
        color={look.shadow}
      />
    </>
  )
}

function Fallback({ theme = 'dark' }) {
  const bg = (SCENE_THEME[theme] || SCENE_THEME.dark).bg
  return (
    <div
      className="absolute inset-0"
      style={{ background: `radial-gradient(circle at 55% 40%, ${bg}cc 0%, ${bg} 65%)` }}
      aria-hidden
    />
  )
}

export default function Scene3D({ className = '', theme = 'dark' }) {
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

  if (reduced || !ready) return <Fallback theme={theme} />

  return (
    <div className={`absolute inset-0 ${className}`} aria-hidden>
      <Suspense fallback={<Fallback theme={theme} />}>
        <Canvas
          key={theme}
          dpr={[1, 1.5]}
          camera={{ position: [0.35, 0.35, 5.2], fov: 38 }}
          gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        >
          <SceneContents theme={theme} />
        </Canvas>
      </Suspense>
    </div>
  )
}
