import { motion, useReducedMotion } from 'framer-motion'

// 기울어진 기저로 만든 2D 격자. 4장 격자 게임의 예고편 역할이다.
const WIDTH = 320
const HEIGHT = 200
const ORIGIN = { x: 42, y: 28 }
const B1 = { x: 48, y: 10 }
const B2 = { x: 14, y: 42 }
const NEAREST = { i: 2, j: 2 }
// 잡음 크기는 격자 간격의 절반보다 충분히 작아서 가장 가까운 점이 하나로 정해진다.
const NOISE = { x: 11, y: -9 }

function latticePoint(i: number, j: number) {
  return { x: ORIGIN.x + i * B1.x + j * B2.x, y: ORIGIN.y + i * B1.y + j * B2.y }
}

const points: { x: number; y: number; key: string }[] = []
for (let i = -3; i <= 7; i++) {
  for (let j = -1; j <= 5; j++) {
    const p = latticePoint(i, j)
    if (p.x > 6 && p.x < WIDTH - 6 && p.y > 6 && p.y < HEIGHT - 6) {
      points.push({ ...p, key: `${i},${j}` })
    }
  }
}

const nearest = latticePoint(NEAREST.i, NEAREST.j)
const target = { x: nearest.x + NOISE.x, y: nearest.y + NOISE.y }

export function LatticeHero({ caption }: { caption: string }) {
  // 동작 줄이기 사용자에게는 등장 애니메이션 없이 최종 장면만 보여준다.
  const reduceMotion = useReducedMotion()

  return (
    <figure className="my-10">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="w-full rounded-xl border border-grid bg-paper-raised"
        role="img"
        aria-label={caption}
      >
        {points.map((p) => (
          <circle key={p.key} cx={p.x} cy={p.y} r={3} className="fill-lattice" />
        ))}

        <motion.g
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <line
            x1={target.x}
            y1={target.y}
            x2={nearest.x}
            y2={nearest.y}
            strokeWidth={1.5}
            strokeDasharray="3 3"
            className="stroke-muted"
          />
          <circle cx={nearest.x} cy={nearest.y} r={7} className="fill-key" />
        </motion.g>

        {/* 무채색이라 목표점은 색 대신 고리로 구분한다 */}
        {[
          { r: 4.5, className: 'fill-noise' },
          { r: 9, className: 'fill-none stroke-noise', strokeWidth: 1.5 },
        ].map(({ r, className, strokeWidth }) => (
          <motion.circle
            key={r}
            r={r}
            className={className}
            strokeWidth={strokeWidth}
            initial={reduceMotion ? false : { cx: nearest.x, cy: nearest.y, opacity: 0 }}
            animate={{ cx: target.x, cy: target.y, opacity: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          />
        ))}
      </svg>
      <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>
    </figure>
  )
}
