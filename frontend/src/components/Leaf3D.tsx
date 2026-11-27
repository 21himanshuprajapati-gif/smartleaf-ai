import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import type { Group } from 'three'

function Plant() {
  const g = useRef<Group>(null)
  const dust = useMemo(() => new Float32Array(Array.from({ length: 150 }, () => (Math.random() - 0.5) * 5)), [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (g.current) { g.current.rotation.y = t * 0.25; g.current.rotation.z = Math.sin(t * 0.8) * 0.03 }
  })
  return (
    <>
      <ambientLight intensity={0.6} /><directionalLight position={[3, 4, 2]} intensity={1.6} color="#d8ffe6" />
      <group ref={g} position={[0, -1.3, 0]}>
        <mesh position={[0, 1.3, 0]}><cylinderGeometry args={[0.04, 0.07, 2.6, 8]} /><meshStandardMaterial color="#2f8f55" /></mesh>
        {Array.from({ length: 9 }, (_, i) => (
          <group key={i} position={[0, 0.4 + i * 0.26, 0]} rotation={[0, i * 2.4, 0]}>
            <mesh position={[0.5 - i * 0.02, 0, 0]} rotation={[0, 0, 0.35 - i * 0.03]} scale={[0.6 - i * 0.03, 0.035, 0.24]}>
              <sphereGeometry args={[1, 20, 12]} /><meshStandardMaterial color={i % 2 ? '#55D68A' : '#3fbf74'} roughness={0.55} />
            </mesh>
          </group>
        ))}
      </group>
      <points><bufferGeometry><bufferAttribute attach="attributes-position" array={dust} count={50} itemSize={3} /></bufferGeometry>
        <pointsMaterial size={0.04} color="#9AFFC4" transparent opacity={0.7} /></points>
    </>
  )
}
const Fallback = () => (
  <svg viewBox="0 0 200 200" className="h-full w-full" role="img" aria-label="Leaf illustration">
    <path d="M100 20C150 50 170 110 100 180C30 110 50 50 100 20Z" fill="#55D68A" opacity=".85" />
    <path d="M100 40V180M100 90L135 70M100 120L65 100" stroke="#123D2A" strokeWidth="4" strokeLinecap="round" />
  </svg>
)
export default function Leaf3D() {
  const ok = useMemo(() => {
    try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')) } catch { return false }
  }, [])
  if (!ok) return <Fallback />
  return <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.3, 4.2], fov: 45 }} gl={{ antialias: false, powerPreference: 'low-power' }}><Plant /></Canvas>
}
