import { Billboard, Instance, Instances, Line, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { combine, latticePoints, nearestPoint, type Vec } from '../../crypto/lattice'
import { Arrow } from '../Arrow'
import { SceneCanvas } from '../SceneCanvas'
import { useThemeColors } from '../useThemeColors'

export type BasisKind = 'good' | 'bad'

// 짧고 거의 직교하는 "좋은 기저"
const GOOD_BASIS: Vec[] = [
  [1, 0, 0.15],
  [0.2, 1, 0],
  [0, 0.25, 1],
]
// 행렬식 1인 정수 행렬을 곱해 만든 "나쁜 기저". 길고 비스듬하지만 같은 격자를 만든다.
const BAD_BASIS: Vec[] = [GOOD_BASIS[0], combine(GOOD_BASIS, [2, 1, 0]), combine(GOOD_BASIS, [2, 1, 1])]

// 계수 공간의 정육면체(각 계수 -3~3)로 잘라 비스듬한 결정 모양이 보이게 한다.
const POINTS = latticePoints(GOOD_BASIS, 3, Infinity)
const NOISE: Vec = [0.22, -0.18, 0.2]
const TARGET: Vec = combine(GOOD_BASIS, [1, 1, 0]).map((x, i) => x + NOISE[i])
const NEAREST = nearestPoint(POINTS, TARGET)

const toVector3 = (v: Vec) => new THREE.Vector3(v[0], v[1], v[2])

export default function LatticeHeroScene({ basis, label }: { basis: BasisKind; label: string }) {
  const colors = useThemeColors()
  const vectors = basis === 'good' ? GOOD_BASIS : BAD_BASIS

  return (
    <SceneCanvas
      label={label}
      camera={{ position: [7.4, 4.6, 8.8], fov: 38 }}
      className="h-full cursor-grab active:cursor-grabbing"
    >
      <fog attach="fog" args={[colors.paper, 10, 19]} />

      <Instances limit={POINTS.length}>
        <sphereGeometry args={[0.055, 14, 10]} />
        <meshStandardMaterial color={colors.lattice} />
        {POINTS.map((p) => (
          <Instance key={p.coeffs.join(',')} position={toVector3(p.position)} />
        ))}
      </Instances>

      {vectors.map((v, i) => (
        <Arrow key={i} to={v} color={colors.ink} />
      ))}

      <Line
        points={[toVector3(TARGET), toVector3(NEAREST.position)]}
        color={colors.muted}
        lineWidth={1.5}
        dashed
        dashSize={0.06}
        gapSize={0.05}
      />
      <mesh position={toVector3(NEAREST.position)}>
        <sphereGeometry args={[0.13, 24, 16]} />
        <meshStandardMaterial color={colors.key} />
      </mesh>
      {/* 무채색이라 목표점은 색 대신 늘 카메라를 향하는 고리로 구분한다 */}
      <Billboard position={toVector3(TARGET)}>
        <mesh>
          <sphereGeometry args={[0.09, 24, 16]} />
          <meshStandardMaterial color={colors.noise} />
        </mesh>
        <mesh>
          <ringGeometry args={[0.16, 0.19, 48]} />
          <meshBasicMaterial color={colors.noise} side={THREE.DoubleSide} />
        </mesh>
      </Billboard>

      <OrbitControls
        makeDefault
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.6}
      />
    </SceneCanvas>
  )
}
