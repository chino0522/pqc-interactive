import { motion } from 'framer-motion'
import { latticePoints, type Vec } from '../../crypto/lattice'
import { GAME } from '../../crypto/latticeGame'

// 세계 좌표 창(격자 단위)과 화면 배율
const X_RANGE = 16
const Y_RANGE = 10
const SCALE = 22
const WIDTH = X_RANGE * 2 * SCALE
const HEIGHT = Y_RANGE * 2 * SCALE
const SUBSCRIPTS = ['₁', '₂']

const toScreen = (v: Vec) => ({ x: WIDTH / 2 + v[0] * SCALE, y: HEIGHT / 2 - v[1] * SCALE })

const LATTICE = latticePoints(GAME[2].good, 8, Infinity).filter(
  (p) => Math.abs(p.position[0]) <= X_RANGE && Math.abs(p.position[1]) <= Y_RANGE,
)

type Props = {
  basis: readonly Vec[]
  player: Vec
  trail: readonly Vec[]
  target: Vec
  nearest: Vec
  reveal: boolean
  label: string
}

export function LatticeView2D({ basis, player, trail, target, nearest, reveal, label }: Props) {
  const p = toScreen(player)
  const goal = toScreen(target)
  const best = toScreen(nearest)
  const origin = toScreen([0, 0])

  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="h-full w-full overflow-hidden rounded-xl border border-grid bg-paper" role="img" aria-label={label}>
      <defs>
        <marker id="arrowhead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" className="fill-ink" />
        </marker>
      </defs>

      {reveal &&
        LATTICE.map((point) => {
          const s = toScreen(point.position)
          return <circle key={point.coeffs.join(',')} cx={s.x} cy={s.y} r={3.5} className="fill-lattice" />
        })}

      {/* 원점 */}
      <path d={`M ${origin.x - 6} ${origin.y} h 12 M ${origin.x} ${origin.y - 6} v 12`} strokeWidth={1.5} className="stroke-muted" />

      {trail.length > 1 && (
        <polyline
          points={trail.map((v) => `${toScreen(v).x},${toScreen(v).y}`).join(' ')}
          fill="none"
          strokeWidth={1.5}
          strokeDasharray="4 4"
          className="stroke-muted"
        />
      )}

      {reveal && <circle cx={best.x} cy={best.y} r={8} className="fill-key" />}

      <circle cx={goal.x} cy={goal.y} r={4.5} className="fill-noise" />
      <circle cx={goal.x} cy={goal.y} r={10} fill="none" strokeWidth={2} className="stroke-noise" />

      {/* 내 위치와, 거기서 한 걸음씩 갈 수 있는 기저 화살표 */}
      <motion.g initial={false} animate={{ x: p.x, y: p.y }} transition={{ type: 'spring', stiffness: 380, damping: 32 }}>
        {basis.map((b, i) => (
          <g key={i}>
            <line x1={0} y1={0} x2={b[0] * SCALE} y2={-b[1] * SCALE} strokeWidth={2.5} markerEnd="url(#arrowhead)" className="stroke-ink" />
            <text x={b[0] * SCALE * 0.55 + 8} y={-b[1] * SCALE * 0.55 - 6} className="fill-ink font-mono text-[14px]">
              b{SUBSCRIPTS[i]}
            </text>
          </g>
        ))}
        <rect x={-7} y={-7} width={14} height={14} transform="rotate(45)" className="fill-ink" />
      </motion.g>
    </svg>
  )
}
