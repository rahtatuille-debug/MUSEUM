import { Footprint } from './models'

export const ROOM = { width: 20, depth: 30, height: 6 }

// The footprint trail crosses the hall towards Turkana Boy.
const trail = Array.from({ length: 30 }, (_, i) => {
  const z = 11 - i * 0.55
  const left = i % 2 === 0
  return [
    { position: [left ? 2.9 : 3.15, 0.012, z], mirror: !left },
    { position: [left ? 3.75 : 4.0, 0.012, z - 0.25], mirror: !left, scale: 0.85 },
  ]
}).flat()

export function Gallery({ mood }) {
  const { width, depth, height } = ROOM
  const walls = [
    { position: [0, height / 2, -depth / 2], rotation: [0, 0, 0], size: [width, height] },
    { position: [0, height / 2, depth / 2], rotation: [0, Math.PI, 0], size: [width, height] },
    { position: [-width / 2, height / 2, 0], rotation: [0, Math.PI / 2, 0], size: [depth, height] },
    { position: [width / 2, height / 2, 0], rotation: [0, -Math.PI / 2, 0], size: [depth, height] },
  ]

  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial color={mood.floor} roughness={0.95} />
      </mesh>

      {/* Sand strip that holds the Laetoli trail */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[3.45, 0.006, 2.8]} receiveShadow>
        <planeGeometry args={[2.2, 18]} />
        <meshStandardMaterial color="#b59060" roughness={1} />
      </mesh>
      {trail.map((t, i) => (
        <Footprint key={i} {...t} />
      ))}

      {/* Walls */}
      {walls.map((w, i) => (
        <mesh key={i} position={w.position} rotation={w.rotation} receiveShadow>
          <planeGeometry args={w.size} />
          <meshStandardMaterial color={mood.wall} roughness={0.9} />
        </mesh>
      ))}

      {/* Skirting along the base of each wall */}
      {walls.map((w, i) => (
        <mesh key={`s${i}`} position={[w.position[0], 0.15, w.position[2]]} rotation={w.rotation}>
          <boxGeometry args={[w.size[0], 0.3, 0.06]} />
          <meshStandardMaterial color="#5c3520" roughness={0.8} />
        </mesh>
      ))}

      {/* Ceiling with warm light strips */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, height, 0]}>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial color={mood.ceiling} roughness={1} />
      </mesh>
      {[-10, -3, 4, 11].map((z) => (
        <mesh key={z} position={[0, height - 0.02, z]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[8, 0.25]} />
          <meshBasicMaterial color="#ffd9a8" />
        </mesh>
      ))}

      {/* Entrance banner over the back wall */}
      <mesh position={[0, 3.6, -depth / 2 + 0.02]}>
        <planeGeometry args={[9, 1.4]} />
        <meshStandardMaterial color="#2a1a12" roughness={0.6} />
      </mesh>
      <mesh position={[0, 3.6, -depth / 2 + 0.03]}>
        <planeGeometry args={[8.6, 0.06]} />
        <meshBasicMaterial color="#e2a85b" />
      </mesh>
    </group>
  )
}
