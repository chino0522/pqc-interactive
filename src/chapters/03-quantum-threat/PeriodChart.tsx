import { useState } from 'react'
import { chapter03 } from '../../content/chapter03'

const t = chapter03.pattern

/**
 * aˣ mod N 막대그래프. 막대 하나하나가 버튼이라 키보드로도 고를 수 있다.
 * 주기를 찾은 뒤에는 x = r, 2r, …의 막대(값 1)를 진하게 칠해 반복 단위를 드러낸다.
 */
export function PeriodChart({
  a,
  N,
  values,
  period,
  selected,
  onSelect,
}: {
  a: number
  N: number
  values: number[]
  /** 찾은 주기. 아직 못 찾았으면 null */
  period: number | null
  selected: number | null
  onSelect: (x: number) => void
}) {
  const [hovered, setHovered] = useState<number | null>(null)
  const shown = hovered ?? selected

  return (
    <figure>
      <p aria-live="polite" className="mb-3 h-6 tabular-nums">
        {shown === null ? <span className="text-muted">{t.readoutIdle}</span> : t.readout(shown, values[shown])}
      </p>

      <div className="flex gap-3">
        {/* y축: 최댓값과 1만 표시해 조용하게 둔다 */}
        <div aria-hidden className="flex w-8 flex-col justify-between pb-6 text-right font-mono text-xs text-muted">
          <span>{N - 1}</span>
          <span>1</span>
        </div>

        <div className="min-w-0 flex-1">
          <div
            role="group"
            aria-label={t.chartLabel(a, N)}
            className="flex h-72 items-end gap-[2px] border-b border-grid"
            onMouseLeave={() => setHovered(null)}
          >
            {values.map((value, x) => {
              const isRepeatPoint = period !== null && x % period === 0
              const isSelected = selected === x
              return (
                <button
                  key={x}
                  type="button"
                  aria-label={t.barAria(x, value)}
                  aria-pressed={isSelected}
                  onClick={() => onSelect(x)}
                  onMouseEnter={() => setHovered(x)}
                  onFocus={() => setHovered(x)}
                  onBlur={() => setHovered(null)}
                  className="group relative flex h-full min-w-0 flex-1 items-end focus-visible:outline-none"
                >
                  <span
                    className={`block w-full rounded-t-[4px] transition-colors ${
                      isRepeatPoint
                        ? 'bg-ink'
                        : isSelected
                          ? 'bg-muted'
                          : 'bg-lattice group-hover:bg-muted'
                    } ${isSelected ? 'outline-2 outline-offset-2 outline-ink' : ''} group-focus-visible:outline-3 group-focus-visible:outline-offset-2 group-focus-visible:outline-key`}
                    style={{ height: `${Math.max((value / (N - 1)) * 100, 2.5)}%` }}
                  />
                </button>
              )
            })}
          </div>
          <div aria-hidden className="mt-1 flex gap-[2px] font-mono text-[11px] text-muted tabular-nums">
            {values.map((_, x) => {
              const isRepeatPoint = period !== null && x % period === 0
              // 좁은 화면에서는 두 자리 숫자가 겹치므로 5의 배수와 반복 지점만 남긴다
              const hideOnNarrow = !isRepeatPoint && x % 5 !== 0
              return (
                <span
                  key={x}
                  className={`min-w-0 flex-1 text-center whitespace-nowrap ${isRepeatPoint ? 'font-semibold text-ink' : ''} ${hideOnNarrow ? 'max-sm:invisible' : ''}`}
                >
                  {x}
                </span>
              )
            })}
          </div>
          <figcaption className="mt-2 text-center text-sm text-muted">x</figcaption>
        </div>
      </div>
      <p className="mt-1 text-sm text-muted">
        <span aria-hidden>↑ </span>
        {t.yAxis(a, N)}
      </p>
    </figure>
  )
}
