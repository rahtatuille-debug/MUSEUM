import { Canvas } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { halls } from './data/halls'
import { Gallery } from './components/Gallery'
import { Exhibit } from './components/Exhibit'
import { Player } from './components/Player'
import { UI } from './components/UI'

export default function App() {
  const hall = halls[0]
  const { mood } = hall

  return (
    <div className="app">
      <Canvas shadows camera={{ fov: 70, near: 0.05, far: 60 }} gl={{ antialias: true }}>
        <color attach="background" args={[mood.fog]} />
        <fog attach="fog" args={[mood.fog, 10, 34]} />
        <ambientLight intensity={0.6} color={mood.ambient} />
        <hemisphereLight args={['#ffe2bd', '#5a3520', 0.7]} />
        <Gallery mood={mood} />
        {/* drei's first Html instance can render empty, so a hidden one goes first */}
        <Html><span /></Html>
        {hall.exhibits.map((ex) => (
          <Exhibit key={ex.id} exhibit={ex} />
        ))}
        <Player exhibits={hall.exhibits} />
      </Canvas>
      <UI hall={hall} />
    </div>
  )
}
