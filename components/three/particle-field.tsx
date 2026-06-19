'use client'

import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Reused across renders so we don't allocate a new Color per render.
const PARTICLE_COLOR = new THREE.Color('#5eead4')

function Particles({ count, animate }: { count: number; animate: boolean }) {
  const pointsRef = useRef<THREE.Points>(null)
  const target = useRef({ x: 0, mx: 0 })

  // Only positions are consumed by PointsMaterial — the old `aScale` attribute
  // was uploaded to the GPU but never read, so it has been removed.
  const positions = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 6 + Math.random() * 9
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.55
      positions[i * 3 + 2] = r * Math.cos(phi)
    }
    return positions
  }, [count])

  useFrame((state, delta) => {
    const points = pointsRef.current
    if (!points || !animate) return
    // Clamp delta so a backgrounded tab doesn't produce a huge jump on resume.
    const dt = Math.min(delta, 0.05)
    points.rotation.y += dt * 0.035
    const t = target.current
    t.x = THREE.MathUtils.lerp(t.x, state.pointer.y * 0.25, 0.04)
    t.mx = THREE.MathUtils.lerp(t.mx, state.pointer.x * 1.2, 0.04)
    points.rotation.x = t.x
    points.position.x = t.mx
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        sizeAttenuation
        color={PARTICLE_COLOR}
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function GlowOrbs({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (!group.current || !animate) return
    group.current.rotation.z = state.clock.elapsedTime * 0.05
  })
  return (
    <group ref={group}>
      {/* Low-poly: these are blurred glow blobs, segments don't need to be high. */}
      <mesh position={[4, 1.5, -4]}>
        <sphereGeometry args={[0.6, 12, 12]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.12} />
      </mesh>
      <mesh position={[-5, -2, -3]}>
        <sphereGeometry args={[0.9, 12, 12]} />
        <meshBasicMaterial color="#2dd4bf" transparent opacity={0.1} />
      </mesh>
    </group>
  )
}

export function ParticleField({ active = true }: { active?: boolean }) {
  // Resolve device capability once, on the client, before the Canvas mounts.
  const { count, dpr, reducedMotion } = useMemo(() => {
    if (typeof window === 'undefined') {
      return { count: 1400, dpr: [1, 1.5] as [number, number], reducedMotion: false }
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const cores = navigator.hardwareConcurrency ?? 4
    const lowEnd = coarse || cores <= 4 || window.innerWidth < 768
    return {
      count: lowEnd ? 900 : 1800,
      dpr: (lowEnd ? [1, 1.25] : [1, 1.5]) as [number, number],
      reducedMotion: reduced,
    }
  }, [])

  const animate = active && !reducedMotion

  return (
    <Canvas
      // Only paint frames when the hero is on screen (and motion is allowed).
      frameloop={animate ? 'always' : 'never'}
      camera={{ position: [0, 0, 14], fov: 60 }}
      dpr={dpr}
      // Antialiasing (MSAA) is costly and pointless for additive-blended points.
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      // Adaptive guard: scale internal resolution down before dropping frames.
      performance={{ min: 0.5 }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Particles count={count} animate={animate} />
      <GlowOrbs animate={animate} />
    </Canvas>
  )
}

export default ParticleField
