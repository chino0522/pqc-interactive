import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { Vec } from '../crypto/lattice'

const UP = new THREE.Vector3(0, 1, 0)
const HEAD_LENGTH = 0.22

/** 원점에서 `to`까지의 화살표. `to`가 바뀌면 부드럽게 늘어나고 돌아간다. */
export function Arrow({ to, color }: { to: Vec; color: string }) {
  const group = useRef<THREE.Group>(null)
  const shaft = useRef<THREE.Mesh>(null)
  const head = useRef<THREE.Mesh>(null)
  const current = useRef(new THREE.Vector3(to[0], to[1], to[2]))
  const target = useMemo(() => new THREE.Vector3(to[0], to[1], to[2]), [to])
  const direction = useMemo(() => new THREE.Vector3(), [])

  useFrame((_, delta) => {
    if (!group.current || !shaft.current || !head.current) return
    current.current.lerp(target, 1 - Math.exp(-delta * 5))
    const len = current.current.length()
    direction.copy(current.current).divideScalar(len)
    group.current.quaternion.setFromUnitVectors(UP, direction)

    const shaftLength = Math.max(len - HEAD_LENGTH, 0.001)
    shaft.current.scale.y = shaftLength
    shaft.current.position.y = shaftLength / 2
    head.current.position.y = shaftLength + HEAD_LENGTH / 2
  })

  return (
    <group ref={group}>
      <mesh ref={shaft}>
        <cylinderGeometry args={[0.022, 0.022, 1, 12]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh ref={head}>
        <coneGeometry args={[0.075, HEAD_LENGTH, 20]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  )
}
