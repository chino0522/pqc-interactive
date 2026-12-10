import { chapter05 } from '../../content/chapter05'

const text = chapter05.decrypt

// 가로를 넓혀 링 바깥 왼쪽에 영역 이름을 둔다(바늘과 겹치지 않게).
const WIDTH = 440
const HEIGHT = 300
const CX = WIDTH / 2 + 30
const C = HEIGHT / 2
const R = 104
const BAND = 22

/** 값 x (mod q)를 원 위의 좌표로. 0이 맨 위, 시계 방향. */
function pointAt(x: number, q: number, radius: number) {
  const angle = (x / q) * 2 * Math.PI - Math.PI / 2
  return { x: CX + radius * Math.cos(angle), y: C + radius * Math.sin(angle) }
}

/**
 * d를 보여주는 원형 다이얼. 0과 ⌊q/2⌋가 마주 보고, 가로 점선이 0과 1을 가르는 경계다.
 * 검은 점은 잡음이 없을 때의 자리, 고리는 실제 d. (무채색이라 모양으로 구분한다)
 */
export function DecryptDial({ d, q, bit, readBit }: { d: number; q: number; bit: number; readBit: number }) {
  const clean = pointAt(bit * Math.floor(q / 2), q, R)
  const actual = pointAt(d, q, R)
  const needleEnd = pointAt(d, q, R - 18)

  return (
    <figure>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="mx-auto w-full max-w-[460px]" role="img" aria-label={text.dialLabel(d, readBit)}>
        {/* 위 절반: 0으로 읽는 곳 / 아래 절반: 1로 읽는 곳 */}
        <path
          d={`M ${CX - R} ${C} A ${R} ${R} 0 0 1 ${CX + R} ${C}`}
          fill="none"
          strokeWidth={BAND}
          className="stroke-grid"
        />
        <path
          d={`M ${CX + R} ${C} A ${R} ${R} 0 0 1 ${CX - R} ${C}`}
          fill="none"
          strokeWidth={BAND}
          className="stroke-lattice"
        />
        <line
          x1={8}
          y1={C}
          x2={CX + R + BAND}
          y2={C}
          strokeDasharray="4 4"
          strokeWidth={1.5}
          className="stroke-muted"
        />

        <text x={CX} y={C - R - BAND} textAnchor="middle" className="fill-ink font-mono text-[13px]">
          0
        </text>
        <text x={CX} y={C + R + BAND + 12} textAnchor="middle" className="fill-ink font-mono text-[13px]">
          {Math.floor(q / 2)}
        </text>
        <text x={8} y={C - 10} className="fill-muted text-[13px]">
          {text.zoneZero}
        </text>
        <text x={8} y={C + 22} className="fill-muted text-[13px]">
          {text.zoneOne}
        </text>

        <line x1={CX} y1={C} x2={needleEnd.x} y2={needleEnd.y} strokeWidth={2} className="stroke-ink" />
        <circle cx={CX} cy={C} r={4} className="fill-ink" />

        <circle cx={clean.x} cy={clean.y} r={7} className="fill-key" />
        <circle cx={actual.x} cy={actual.y} r={12} fill="none" strokeWidth={2.5} className="stroke-ink" />
      </svg>

      <figcaption className="mt-2 flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm text-muted">
        <span className="inline-flex items-center gap-2">
          <svg aria-hidden width="14" height="14" viewBox="0 0 14 14">
            <circle cx="7" cy="7" r="5" className="fill-key" />
          </svg>
          {text.legendClean}
        </span>
        <span className="inline-flex items-center gap-2">
          <svg aria-hidden width="18" height="18" viewBox="0 0 18 18">
            <circle cx="9" cy="9" r="7" fill="none" strokeWidth="2" className="stroke-ink" />
          </svg>
          {text.legendActual} = <span className="font-mono text-ink">{d}</span>
        </span>
      </figcaption>
    </figure>
  )
}
