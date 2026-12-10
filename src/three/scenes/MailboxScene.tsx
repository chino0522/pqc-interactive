import { ContactShadows, Edges, OrbitControls, RoundedBox, useCursor } from '@react-three/drei'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { SceneCanvas } from '../SceneCanvas'
import { useThemeColors } from '../useThemeColors'

// 우체통 치수와 위치 (세계 좌표)
const BODY = { w: 1.3, h: 1.5, d: 1, y: 0.75 }
const FRONT_Z = BODY.d / 2
const SLOT = new THREE.Vector3(0, 1.25, FRONT_Z)
const SLOT_FRONT = new THREE.Vector3(0, 1.25, FRONT_Z + 0.25)
const DOOR = { w: 1.0, h: 0.8, y: 0.55 }
const LETTER_START = new THREE.Vector3(-1.4, 1.1, 0.95)
const DRAG_PLANE = new THREE.Plane(new THREE.Vector3(0, 0, 1), -0.95)
const DROP_RADIUS = 0.5
const MAX_SHOWN_LETTERS = 6

type Mode = 'idle' | 'drag' | 'inserting'

type Props = {
  letterCount: number
  open: boolean
  /** 값이 바뀔 때마다 문이 덜컹거린다(잠김) */
  shakeKey: number
  /** 값이 바뀔 때마다 편지가 스스로 투입구로 들어간다 */
  insertKey: number
  onInsert: () => void
  onDoorClick: () => void
  label: string
}

export default function MailboxScene({ letterCount, open, shakeKey, insertKey, onInsert, onDoorClick, label }: Props) {
  const colors = useThemeColors()
  const [dragging, setDragging] = useState(false)

  return (
    <SceneCanvas label={label} camera={{ position: [2.1, 1.3, 4.1], fov: 38 }} className="h-full" fitNarrow>
      <group>
        {/* 기둥과 몸통 */}
        <mesh position={[0, -0.6, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 1.2, 20]} />
          <meshStandardMaterial color={colors.muted} />
        </mesh>
        <RoundedBox args={[BODY.w, BODY.h, BODY.d]} radius={0.08} position={[0, BODY.y, 0]}>
          <meshStandardMaterial color={colors.ink} roughness={0.6} />
        </RoundedBox>

        {/* 투입구: 누구나 넣을 수 있다 */}
        <mesh position={SLOT}>
          <boxGeometry args={[0.8, 0.07, 0.04]} />
          <meshStandardMaterial color={colors.key} />
        </mesh>

        <Interior visible={open} letterCount={letterCount} colors={colors} />
        <Door open={open} shakeKey={shakeKey} onClick={onDoorClick} colors={colors} />
        <Flag raised={letterCount > 0} colors={colors} />

        <Letter
          insertKey={insertKey}
          onInsert={onInsert}
          onDragChange={setDragging}
          colors={colors}
        />

        <ContactShadows position={[0, -1.2, 0]} opacity={0.3} scale={6} blur={2.4} far={3} />
      </group>

      <OrbitControls
        makeDefault
        enabled={!dragging}
        enableZoom={false}
        enablePan={false}
        target={[0, 0.15, 0]}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 1.9}
        minAzimuthAngle={-Math.PI / 2.2}
        maxAzimuthAngle={Math.PI / 2.2}
      />
    </SceneCanvas>
  )
}

type Colors = ReturnType<typeof useThemeColors>

/** 아래쪽 문. 경첩(왼쪽 모서리)을 축으로 열리고, 잠겼을 때는 덜컹거린다. */
function Door({ open, shakeKey, onClick, colors }: { open: boolean; shakeKey: number; onClick: () => void; colors: Colors }) {
  const hinge = useRef<THREE.Group>(null)
  const shakeStart = useRef<number | null>(null)
  const [hovered, setHovered] = useState(false)
  useCursor(hovered)

  useEffect(() => {
    if (shakeKey > 0) shakeStart.current = performance.now()
  }, [shakeKey])

  useFrame((_, delta) => {
    if (!hinge.current) return
    const target = open ? -1.9 : 0
    let angle = THREE.MathUtils.damp(hinge.current.rotation.y, target, 8, delta)
    if (shakeStart.current !== null) {
      const t = (performance.now() - shakeStart.current) / 1000
      if (t > 0.5) shakeStart.current = null
      else angle += Math.sin(t * 60) * 0.06 * (1 - t / 0.5)
    }
    hinge.current.rotation.y = angle
  })

  return (
    <group ref={hinge} position={[-DOOR.w / 2, DOOR.y, FRONT_Z + 0.01]}>
      <group
        position={[DOOR.w / 2, 0, 0]}
        onClick={(e) => {
          e.stopPropagation()
          onClick()
        }}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
        }}
        onPointerOut={() => setHovered(false)}
      >
        <RoundedBox args={[DOOR.w, DOOR.h, 0.04]} radius={0.02}>
          <meshStandardMaterial color={colors.muted} roughness={0.5} />
        </RoundedBox>
        {/* 자물쇠와 열쇠 구멍 */}
        <mesh position={[DOOR.w / 2 - 0.15, 0, 0.03]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.04, 24]} />
          <meshStandardMaterial color={colors.lattice} metalness={0.4} roughness={0.3} />
        </mesh>
        <mesh position={[DOOR.w / 2 - 0.15, -0.01, 0.055]}>
          <boxGeometry args={[0.02, 0.06, 0.01]} />
          <meshStandardMaterial color={colors.key} />
        </mesh>
      </group>
    </group>
  )
}

/** 문이 열렸을 때 보이는 안쪽과 쌓인 편지 */
function Interior({ visible, letterCount, colors }: { visible: boolean; letterCount: number; colors: Colors }) {
  if (!visible) return null
  const shown = Math.min(letterCount, MAX_SHOWN_LETTERS)
  return (
    <group position={[0, DOOR.y, FRONT_Z + 0.004]}>
      <mesh>
        <planeGeometry args={[DOOR.w, DOOR.h]} />
        <meshBasicMaterial color={colors.key} />
      </mesh>
      {Array.from({ length: shown }, (_, i) => (
        <mesh key={i} position={[(i - (shown - 1) / 2) * 0.05, -0.25 + i * 0.07, 0.01]} rotation={[0, 0, (i % 2 ? 1 : -1) * 0.08]}>
          <planeGeometry args={[0.55, 0.32]} />
          <meshBasicMaterial color={colors.paper} />
        </mesh>
      ))}
    </group>
  )
}

/** 옆면 깃발. 편지가 있으면 올라간다. */
function Flag({ raised, colors }: { raised: boolean; colors: Colors }) {
  const arm = useRef<THREE.Group>(null)
  useFrame((_, delta) => {
    if (arm.current) arm.current.rotation.x = THREE.MathUtils.damp(arm.current.rotation.x, raised ? 0 : Math.PI / 2, 6, delta)
  })
  return (
    <group ref={arm} position={[BODY.w / 2 + 0.03, 0.75, 0.2]}>
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[0.03, 0.6, 0.04]} />
        <meshStandardMaterial color={colors.noise} />
      </mesh>
      <mesh position={[0, 0.52, -0.12]}>
        <boxGeometry args={[0.03, 0.18, 0.24]} />
        <meshStandardMaterial color={colors.noise} />
      </mesh>
    </group>
  )
}

/** 끌어서 투입구에 넣는 편지. 투입구 근처에 놓으면 빨려 들어가고, 아니면 제자리로 돌아온다. */
function Letter({
  insertKey,
  onInsert,
  onDragChange,
  colors,
}: {
  insertKey: number
  onInsert: () => void
  onDragChange: (dragging: boolean) => void
  colors: Colors
}) {
  const ref = useRef<THREE.Group>(null)
  const mode = useRef<Mode>('idle')
  const phase = useRef(0)
  const target = useMemo(() => LETTER_START.clone(), [])
  const hit = useMemo(() => new THREE.Vector3(), [])
  const [hovered, setHovered] = useState(false)
  useCursor(hovered, 'grab')

  useEffect(() => {
    if (insertKey > 0 && mode.current === 'idle') mode.current = 'inserting'
  }, [insertKey])

  useFrame((_, delta) => {
    const g = ref.current
    if (!g) return
    if (mode.current === 'inserting') {
      // 1단계: 눕혀서 투입구 앞으로 / 2단계: 안쪽으로 밀어 넣기 (몸통에 가려 사라진다)
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -Math.PI / 2, 12, delta)
      g.rotation.z = THREE.MathUtils.damp(g.rotation.z, 0, 12, delta)
      if (phase.current === 0) {
        g.position.lerp(SLOT_FRONT, 1 - Math.exp(-delta * 10))
        if (g.position.distanceTo(SLOT_FRONT) < 0.03) phase.current = 1
      } else {
        g.position.z -= delta * 1.6
        if (g.position.z < SLOT.z - 0.3) {
          mode.current = 'idle'
          phase.current = 0
          g.position.copy(LETTER_START)
          g.rotation.set(0, 0, 0.12)
          onInsert()
        }
      }
      return
    }
    if (mode.current === 'idle') {
      g.position.lerp(LETTER_START, 1 - Math.exp(-delta * 8))
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0, 8, delta)
      g.rotation.z = THREE.MathUtils.damp(g.rotation.z, 0.12, 8, delta)
    } else {
      g.position.lerp(target, 1 - Math.exp(-delta * 20))
    }
  })

  const onDown = (e: ThreeEvent<PointerEvent>) => {
    if (mode.current !== 'idle') return
    e.stopPropagation()
    ;(e.target as Element).setPointerCapture(e.pointerId)
    mode.current = 'drag'
    onDragChange(true)
  }
  const onMove = (e: ThreeEvent<PointerEvent>) => {
    if (mode.current !== 'drag') return
    if (e.ray.intersectPlane(DRAG_PLANE, hit)) target.set(hit.x, hit.y, DRAG_PLANE.constant * -1)
  }
  const onUp = (e: ThreeEvent<PointerEvent>) => {
    if (mode.current !== 'drag') return
    ;(e.target as Element).releasePointerCapture(e.pointerId)
    onDragChange(false)
    const nearSlot = Math.hypot(target.x - SLOT.x, target.y - SLOT.y) < DROP_RADIUS
    mode.current = nearSlot ? 'inserting' : 'idle'
  }

  return (
    <group
      ref={ref}
      position={LETTER_START}
      rotation={[0, 0, 0.12]}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <mesh>
        <boxGeometry args={[0.62, 0.4, 0.015]} />
        <meshStandardMaterial color={colors.paper} />
        <Edges color={colors.muted} />
      </mesh>
      {/* 봉투 날개 */}
      <mesh position={[0, 0.07, 0.009]} rotation={[0, 0, Math.PI]}>
        <circleGeometry args={[0.2, 3, Math.PI / 2]} />
        <meshBasicMaterial color={colors.lattice} />
      </mesh>
    </group>
  )
}
