import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { useMuseum } from '../store'
import { Skeleton, StoneTools, FootprintCast } from './models'

const MODELS = { skeleton: Skeleton, tools: StoneTools, footprints: FootprintCast }

export function Exhibit({ exhibit }) {
  const model = useRef()
  const focused = useMuseum((s) => s.focusedId === exhibit.id)
  const active = useMuseum((s) => s.activeId === exhibit.id)
  const seen = useMuseum((s) => s.seen.includes(exhibit.id))
  const Model = MODELS[exhibit.model]
  const isSkeleton = exhibit.model === 'skeleton'
  const lightTarget = useMemo(() => new THREE.Object3D(), [])

  // When examined, the artefact lifts slightly and turns slowly.
  useFrame((_, delta) => {
    if (!model.current) return
    const targetY = active ? 0.15 : 0
    model.current.position.y += (targetY - model.current.position.y) * Math.min(1, delta * 4)
    if (active) model.current.rotation.y += delta * 0.6
  })

  return (
    <group position={exhibit.position}>
      {/* Plinth: a low platform for the skeleton, a stand for the others */}
      {isSkeleton ? (
        <mesh position={[0, 0.15, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[1.1, 1.2, 0.3, 48]} />
          <meshStandardMaterial color="#6e4a30" roughness={0.55} />
        </mesh>
      ) : (
        <mesh position={[0, 0.5, 0]} receiveShadow castShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#6e4a30" roughness={0.55} />
        </mesh>
      )}

      {/* Glass case over the stone tools */}
      {exhibit.model === 'tools' && (
        <mesh position={[0, 1.35, 0]}>
          <boxGeometry args={[0.95, 0.7, 0.95]} />
          <meshPhysicalMaterial color="#ffffff" transparent opacity={0.12} roughness={0} transmission={0.6} />
        </mesh>
      )}

      <group ref={model} position={[0, 0, 0]}>
        <group position={[0, isSkeleton ? 0.3 : 0, 0]}>
          <Model />
        </group>
      </group>

      {/* Spotlight; brighter when you look at it */}
      <spotLight
        position={[0, 5.5, 1.5]}
        angle={0.45}
        penumbra={0.6}
        intensity={focused || active ? 90 : 45}
        distance={12}
        color="#ffd2a1"
        castShadow
        shadow-mapSize={[1024, 1024]}
        target={lightTarget}
      />
      <primitive object={lightTarget} position={[0, 1, 0]} />

      {/* Floating label */}
      <Html position={[0, isSkeleton ? 2.25 : 2.0, 0]} center distanceFactor={8} pointerEvents="none">
        <div className={`label ${focused ? 'label--focused' : ''}`}>
          {seen && <span className="label__tick">✓</span>}
          {exhibit.title}
        </div>
      </Html>
    </group>
  )
}
