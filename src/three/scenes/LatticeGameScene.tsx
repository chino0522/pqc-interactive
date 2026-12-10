import { Instance, Instances, Line, OrbitControls } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, type ReactNode } from 'react'
import * as THREE from 'three'
import { latticePoints, type Vec } from '../../crypto/lattice'
import { GAME } from '../../crypto/latticeGame'
import { Arrow } from '../Arrow'
import { SceneCanvas } from '../SceneCanvas'
import { TargetMarker } from '../TargetMarker'
import { useThemeColors } from '../useThemeColors'

const LATTICE = latticePoints(GAME[3].good, 4, Infinity).filter((p) => p.position.every((x) => Math.abs(x) <= 3.6))

const toVector3 = (v: Vec) => new THREE.Vector3(v[0], v[1], v[2] ?? 0)

type Props = {
  basis: readonly Vec[]
  player: Vec
  trail: readonly Vec[]
  target: Vec
  nearest: Vec
  reveal: boolean
  label: string
}

export default function LatticeGameScene({ basis, player, trail, target, nearest, reveal, label }: Props) {
  const colors = useThemeColors()

  return (
    <SceneCanvas label={label} camera={{ position: [6.2, 4.2, 7.4], fov: 40 }} className="h-full cursor-grab active:cursor-grabbing">
      <fog attach="fog" args={[colors.paper, 9, 17]} />

      {reveal && (
        <Instances limit={LATTICE.length}>
          <sphereGeometry args={[0.055, 14, 10]} />
          <meshStandardMaterial color={colors.lattice} />
          {LATTICE.map((p) => (
            <Instance key={p.coeffs.join(',')} position={toVector3(p.position)} />
          ))}
        </Instances>
      )}

      {/* 원점 */}
      <mesh>
        <octahedronGeometry args={[0.07]} />
        <meshStandardMaterial color={colors.muted} />
      </mesh>

      {trail.length > 1 && (
        <Line points={trail.map(toVector3)} color={colors.muted} lineWidth={1.5} dashed dashSize={0.08} gapSize={0.06} />
      )}

      {reveal && (
        <mesh position={toVector3(nearest)}>
          <sphereGeometry args={[0.13, 24, 16]} />
          <meshStandardMaterial color={colors.key} />
        </mesh>
      )}

      <TargetMarker position={toVector3(target)} color={colors.noise} />

      <Follow to={player}>
        {basis.map((b, i) => (
          <Arrow key={i} to={b} color={colors.ink} />
        ))}
        <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
          <boxGeometry args={[0.18, 0.18, 0.18]} />
          <meshStandardMaterial color={colors.ink} />
        </mesh>
      </Follow>

      <OrbitControls makeDefault enableZoom={false} enablePan={false} />
    </SceneCanvas>
  )
}

/** 자식들을 `to` 위치로 부드럽게 옮긴다. */
function Follow({ to, children }: { to: Vec; children: ReactNode }) {
  const group = useRef<THREE.Group>(null)
  const target = useMemo(() => toVector3(to), [to])

  useFrame((_, delta) => {
    group.current?.position.lerp(target, 1 - Math.exp(-delta * 10))
  })

  return <group ref={group}>{children}</group>
}
