import { useMemo } from 'react'
import * as THREE from 'three'

const boneMaterial = new THREE.MeshStandardMaterial({ color: '#e6d8bd', roughness: 0.75 })
const stoneMaterial = new THREE.MeshStandardMaterial({ color: '#7d6a58', roughness: 0.95, flatShading: true })

// A cylinder stretched between two points.
function Bone({ from, to, radius = 0.025 }) {
  const { position, quaternion, length } = useMemo(() => {
    const a = new THREE.Vector3(...from)
    const b = new THREE.Vector3(...to)
    const dir = b.clone().sub(a)
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize())
    return { position: a.add(b).multiplyScalar(0.5), quaternion: q, length: dir.length() }
  }, [from, to])
  return (
    <mesh position={position} quaternion={quaternion} material={boneMaterial} castShadow>
      <cylinderGeometry args={[radius, radius * 0.85, length, 10]} />
    </mesh>
  )
}

// A stylised Homo erectus skeleton, about 1.6 m tall.
export function Skeleton() {
  const ribs = [1.3, 1.25, 1.2, 1.15, 1.1, 1.05]
  return (
    <group>
      {/* Skull and jaw */}
      <mesh position={[0, 1.52, 0]} scale={[1, 1.05, 1.15]} material={boneMaterial} castShadow>
        <sphereGeometry args={[0.1, 24, 24]} />
      </mesh>
      <mesh position={[0, 1.43, 0.05]} material={boneMaterial} castShadow>
        <boxGeometry args={[0.1, 0.04, 0.08]} />
      </mesh>

      {/* Spine */}
      <Bone from={[0, 0.95, -0.03]} to={[0, 1.42, -0.02]} radius={0.022} />

      {/* Ribcage */}
      {ribs.map((y, i) => (
        <mesh key={y} position={[0, y, 0.02]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.7, 1]} material={boneMaterial} castShadow>
          <torusGeometry args={[0.13 - i * 0.006, 0.008, 6, 24, Math.PI * 1.7]} />
        </mesh>
      ))}

      {/* Shoulders and arms */}
      <Bone from={[-0.18, 1.34, 0]} to={[0.18, 1.34, 0]} radius={0.012} />
      <Bone from={[-0.19, 1.33, 0]} to={[-0.23, 1.03, 0.02]} />
      <Bone from={[0.19, 1.33, 0]} to={[0.23, 1.03, 0.02]} />
      <Bone from={[-0.23, 1.02, 0.02]} to={[-0.25, 0.78, 0.06]} radius={0.018} />
      <Bone from={[0.23, 1.02, 0.02]} to={[0.25, 0.78, 0.06]} radius={0.018} />

      {/* Pelvis */}
      <mesh position={[0, 0.93, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.25, 0.8, 1]} material={boneMaterial} castShadow>
        <torusGeometry args={[0.09, 0.02, 8, 24]} />
      </mesh>

      {/* Legs and feet */}
      <Bone from={[-0.09, 0.9, 0]} to={[-0.1, 0.49, 0.01]} radius={0.03} />
      <Bone from={[0.09, 0.9, 0]} to={[0.1, 0.49, 0.01]} radius={0.03} />
      <Bone from={[-0.1, 0.47, 0.01]} to={[-0.1, 0.07, 0]} radius={0.024} />
      <Bone from={[0.1, 0.47, 0.01]} to={[0.1, 0.07, 0]} radius={0.024} />
      <mesh position={[-0.1, 0.03, 0.05]} material={boneMaterial} castShadow>
        <boxGeometry args={[0.07, 0.04, 0.18]} />
      </mesh>
      <mesh position={[0.1, 0.03, 0.05]} material={boneMaterial} castShadow>
        <boxGeometry args={[0.07, 0.04, 0.18]} />
      </mesh>
    </group>
  )
}

// Rough flaked stones, like the Lomekwi cores.
export function StoneTools() {
  const stones = useMemo(
    () =>
      [
        [-0.25, 0.08, 0.05, 0.14],
        [0.05, 0.07, -0.1, 0.12],
        [0.28, 0.06, 0.08, 0.1],
        [-0.05, 0.05, 0.18, 0.08],
        [0.18, 0.04, -0.22, 0.07],
      ].map(([x, y, z, r], i) => ({
        position: [x, y, z],
        radius: r,
        rotation: [i * 1.3, i * 0.7, i * 2.1],
        scale: [1, 0.6 + (i % 2) * 0.2, 0.85],
      })),
    []
  )
  return (
    <group position={[0, 1.05, 0]}>
      {stones.map((s, i) => (
        <mesh key={i} position={s.position} rotation={s.rotation} scale={s.scale} material={stoneMaterial} castShadow>
          <dodecahedronGeometry args={[s.radius, 0]} />
        </mesh>
      ))}
    </group>
  )
}

// A single cast footprint shown on the lectern; the full trail runs across the floor.
export function FootprintCast() {
  return (
    <group position={[0, 1.12, 0]} rotation={[-0.5, 0, 0]}>
      <mesh receiveShadow>
        <boxGeometry args={[0.45, 0.06, 0.35]} />
        <meshStandardMaterial color="#9b8569" roughness={1} />
      </mesh>
      <Footprint position={[0, 0.032, 0]} scale={1.6} />
    </group>
  )
}

export function Footprint({ position, rotation = 0, scale = 1, mirror = false }) {
  return (
    <group position={position} rotation={[0, rotation, 0]} scale={[mirror ? -scale : scale, scale, scale]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} scale={[0.45, 1, 1]}>
        <circleGeometry args={[0.1, 20]} />
        <meshStandardMaterial color="#5a4632" roughness={1} />
      </mesh>
      {[-0.05, -0.025, 0, 0.022, 0.042].map((x, i) => (
        <mesh key={i} position={[x, 0.001, -0.115 + Math.abs(x) * 0.6]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[i === 0 ? 0.02 : 0.013, 12]} />
          <meshStandardMaterial color="#5a4632" roughness={1} />
        </mesh>
      ))}
    </group>
  )
}
