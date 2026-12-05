import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { PointerLockControls } from '@react-three/drei'
import * as THREE from 'three'
import { useMuseum } from '../store'
import { setProximity, narrate } from '../audio'
import { ROOM } from './Gallery'

const EYE_HEIGHT = 1.65
const SPEED = 3.2
const EXHIBIT_RADIUS = 1.35
const FOCUS_DISTANCE = 5.5
const FOCUS_ANGLE = Math.cos(0.32)

const forward = new THREE.Vector3()
const right = new THREE.Vector3()
const toExhibit = new THREE.Vector3()
const move = new THREE.Vector3()

// Lets the UI (outside the 3D canvas) lock the pointer.
export const pointerLock = { lock: () => {}, unlock: () => {} }

export function Player({ exhibits }) {
  const controls = useRef()
  const keys = useRef({})
  const camera = useThree((s) => s.camera)
  const setLocked = useMuseum((s) => s.setLocked)
  const setFocused = useMuseum((s) => s.setFocused)

  useEffect(() => {
    camera.position.set(0, EYE_HEIGHT, 12)
    camera.lookAt(0, EYE_HEIGHT, 0)
  }, [camera])

  useEffect(() => {
    pointerLock.lock = () => controls.current?.lock()
    pointerLock.unlock = () => controls.current?.unlock()

    const examine = () => {
      const { focusedId, activeId, locked, open } = useMuseum.getState()
      if (!locked || activeId || !focusedId) return
      open(focusedId)
      narrate(exhibits.find((e) => e.id === focusedId).story)
      controls.current?.unlock()
    }
    const down = (e) => {
      keys.current[e.code] = true
      if (e.code === 'KeyE') examine()
    }
    const up = (e) => (keys.current[e.code] = false)
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('mousedown', examine)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('mousedown', examine)
    }
  }, [exhibits])

  useFrame((_, delta) => {
    const { locked, activeId } = useMuseum.getState()
    const k = keys.current

    // Walking
    if (locked && !activeId) {
      camera.getWorldDirection(forward)
      forward.y = 0
      forward.normalize()
      right.crossVectors(forward, camera.up).normalize()
      move.set(0, 0, 0)
      if (k.KeyW || k.ArrowUp) move.add(forward)
      if (k.KeyS || k.ArrowDown) move.sub(forward)
      if (k.KeyD || k.ArrowRight) move.add(right)
      if (k.KeyA || k.ArrowLeft) move.sub(right)
      if (move.lengthSq() > 0) {
        const sprint = k.ShiftLeft || k.ShiftRight ? 1.8 : 1
        camera.position.addScaledVector(move.normalize(), SPEED * sprint * Math.min(delta, 0.1))
      }
    }

    // Keep inside the room and out of the plinths
    const p = camera.position
    p.x = THREE.MathUtils.clamp(p.x, -ROOM.width / 2 + 0.5, ROOM.width / 2 - 0.5)
    p.z = THREE.MathUtils.clamp(p.z, -ROOM.depth / 2 + 0.5, ROOM.depth / 2 - 0.5)
    p.y = EYE_HEIGHT
    for (const ex of exhibits) {
      const dx = p.x - ex.position[0]
      const dz = p.z - ex.position[2]
      const d = Math.hypot(dx, dz)
      if (d < EXHIBIT_RADIUS && d > 0.0001) {
        p.x = ex.position[0] + (dx / d) * EXHIBIT_RADIUS
        p.z = ex.position[2] + (dz / d) * EXHIBIT_RADIUS
      }
    }

    // Work out which exhibit you're looking at, and set each exhibit's sound
    camera.getWorldDirection(forward)
    let best = null
    let bestDistance = Infinity
    for (const ex of exhibits) {
      toExhibit.set(ex.position[0], 1.1, ex.position[2]).sub(p)
      const distance = toExhibit.length()
      setProximity(ex.id, distance)
      if (distance < FOCUS_DISTANCE && toExhibit.normalize().dot(forward) > FOCUS_ANGLE && distance < bestDistance) {
        best = ex.id
        bestDistance = distance
      }
    }
    setFocused(best)
  })

  return (
    <PointerLockControls
      ref={controls}
      selector="#no-auto-lock"
      onLock={() => setLocked(true)}
      onUnlock={() => setLocked(false)}
    />
  )
}
