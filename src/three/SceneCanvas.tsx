import { Canvas } from '@react-three/fiber'
import { useRef, type ReactNode } from 'react'
import { useInView } from './useInView'

type Props = {
  /** 화면 낭독기용 장면 설명 */
  label: string
  camera: { position: [number, number, number]; fov: number }
  className?: string
  children: ReactNode
}

/**
 * 모든 3D 장면이 쓰는 공용 캔버스.
 * 배경은 투명해서 뒤의 모눈종이가 비친다. 톤 매핑을 끄고(flat) 디자인 토큰 색을 그대로 쓴다.
 */
export function SceneCanvas({ label, camera, className, children }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)

  return (
    <div ref={ref} role="img" aria-label={label} className={className}>
      <Canvas flat dpr={[1, 2]} frameloop={inView ? 'always' : 'never'} camera={camera}>
        <ambientLight intensity={1.6} />
        <directionalLight position={[4, 6, 5]} intensity={1.4} />
        {children}
      </Canvas>
    </div>
  )
}
