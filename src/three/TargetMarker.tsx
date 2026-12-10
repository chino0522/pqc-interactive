import { Billboard } from '@react-three/drei'
import * as THREE from 'three'

/** 잡음 섞인 목표점. 무채색이라 색 대신 늘 카메라를 향하는 고리로 구분한다. */
export function TargetMarker({ position, color }: { position: THREE.Vector3; color: string }) {
  return (
    <Billboard position={position}>
      <mesh>
        <sphereGeometry args={[0.09, 24, 16]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh>
        <ringGeometry args={[0.16, 0.19, 48]} />
        <meshBasicMaterial color={color} side={THREE.DoubleSide} />
      </mesh>
    </Billboard>
  )
}
