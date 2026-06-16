'use client'

import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

function Particles({ count = 2600 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null)
  const { mouse } = useThree()

  const { positions, scales } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const scales = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      // distribute in a soft sphere / disc cloud
      const r = 6 + Math.random() * 9
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = (r * Math.sin(phi) * Math.sin(theta)) * 0.55
      positions[i * 3 + 2] = r * Math.cos(phi)
      scales[i] = Math.random()
    }
    return { positions, scales }
  }, [count])

  useFrame((state, delta) => {
    if (!pointsRef.current) return
    pointsRef.current.rotation.y += delta * 0.035
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      mouse.y * 0.25,
      0.04,
    )
    pointsRef.current.position.x = THREE.MathUtils.lerp(
      pointsRef.current.position.x,
      mouse.x * 1.2,
      0.04,
    )
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        sizeAttenuation
        color={new THREE.Color('#5eead4')}
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function GlowOrbs() {
  const group = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (!group.current) return
    group.current.rotation.z = state.clock.elapsedTime * 0.05
  })
  return (
    <group ref={group}>
      <mesh position={[4, 1.5, -4]}>
        <sphereGeometry args={[0.6, 24, 24]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.12} />
      </mesh>
      <mesh position={[-5, -2, -3]}>
        <sphereGeometry args={[0.9, 24, 24]} />
        <meshBasicMaterial color="#2dd4bf" transparent opacity={0.1} />
      </mesh>
    </group>
  )
}

export function ParticleField() {
  return (
    <Canvas
      camera={{ position: [0, 0, 14], fov: 60 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Particles />
      <GlowOrbs />
    </Canvas>
  )
}

export default ParticleField
