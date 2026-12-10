import { Canvas, useThree } from '@react-three/fiber'
import { useEffect, useRef, type ReactNode } from 'react'
import * as THREE from 'three'
import { ui } from '../content/ui'
import { useInView } from './useInView'

type Props = {
  /** 화면 낭독기용 장면 설명 */
  label: string
  camera: { position: [number, number, number]; fov: number }
  className?: string
  /** 세로로 긴 화면에서 카메라를 뒤로 물려 장면 양 끝이 잘리지 않게 한다 */
  fitNarrow?: boolean
  children: ReactNode
}

// 장면마다 OrbitControls에 makeDefault를 주므로 state.controls로 꺼낼 수 있다
type Controls = { target: THREE.Vector3; update: () => void; saveState: () => void; reset: () => void }

/** fitNarrow 장면은 PC 화면의 이 가로세로비에 맞춰 구도를 잡았다. 이보다 좁으면 그만큼 카메라를 물린다 */
const FRAMED_ASPECT = 1.3
const MAX_PULL_BACK = 1.8

/**
 * 모든 3D 장면이 쓰는 공용 캔버스.
 * 배경은 투명해서 뒤의 모눈종이가 비친다. 톤 매핑을 끄고(flat) 디자인 토큰 색을 그대로 쓴다.
 * 오른쪽 아래에 회전을 처음 각도로 되돌리는 버튼을 항상 둔다.
 */
export function SceneCanvas({ label, camera, className, fitNarrow = false, children }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const controlsRef = useRef<Controls | null>(null)

  return (
    <div ref={ref} className={`relative ${className ?? ''}`}>
      <div role="img" aria-label={label} className="h-full">
        <Canvas flat dpr={[1, 2]} frameloop={inView ? 'always' : 'never'} camera={camera}>
          <ambientLight intensity={1.6} />
          <directionalLight position={[4, 6, 5]} intensity={1.4} />
          <CameraFit base={camera.position} fitNarrow={fitNarrow} controlsRef={controlsRef} />
          {children}
        </Canvas>
      </div>
      <button
        type="button"
        onClick={() => controlsRef.current?.reset()}
        className="absolute right-2 bottom-2 min-h-11 rounded-lg border border-grid bg-paper/90 px-3 text-sm text-muted transition-colors hover:border-ink hover:text-ink"
      >
        <span aria-hidden>↺ </span>
        {ui.resetView}
      </button>
    </div>
  )
}

function CameraFit({
  base,
  fitNarrow,
  controlsRef,
}: {
  base: [number, number, number]
  fitNarrow: boolean
  controlsRef: { current: Controls | null }
}) {
  const controls = useThree((state) => state.controls) as unknown as Controls | null
  const cameraObject = useThree((state) => state.camera)
  const aspect = useThree((state) => state.size.width / Math.max(state.size.height, 1))
  const [x, y, z] = base

  useEffect(() => {
    controlsRef.current = controls
    if (!controls) return
    const pull = fitNarrow ? THREE.MathUtils.clamp(FRAMED_ASPECT / aspect, 1, MAX_PULL_BACK) : 1
    const offset = new THREE.Vector3(x, y, z).sub(controls.target).multiplyScalar(pull)
    cameraObject.position.copy(controls.target).add(offset)
    controls.update()
    // 처음 각도로 되돌릴 때 이 위치로 돌아오게 한다
    controls.saveState()
  }, [controls, cameraObject, aspect, fitNarrow, x, y, z, controlsRef])

  return null
}
