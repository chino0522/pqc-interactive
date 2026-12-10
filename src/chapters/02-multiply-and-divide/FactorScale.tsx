import { useState } from 'react'
import { chapter02, durationText } from '../../content/chapter02'
import { logSecondsToFactor } from '../../crypto/factoringCost'

const t = chapter02.scale
const MIN_DIGITS = 10
const MAX_DIGITS = 617

// 시간 막대는 log10(초) 0 ~ 24 구간을 그린다
const LOG_MAX = 24
const YEAR = 365.25 * 86_400
const TICKS = [
  { label: '1초', log10: 0 },
  { label: '1일', log10: Math.log10(86_400) },
  { label: '1년', log10: Math.log10(YEAR) },
  { label: '1만 년', log10: Math.log10(1e4 * YEAR) },
  { label: '우주 나이', log10: Math.log10(1.38e10 * YEAR) },
]

export function FactorScale() {
  const [digits, setDigits] = useState(50)
  const logSeconds = logSecondsToFactor(digits)
  const log10 = logSeconds / Math.LN10
  const fill = Math.min(Math.max(log10 / LOG_MAX, 0), 1)

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
      <div>
        <h2 className="text-2xl font-bold">3. {t.heading}</h2>
        <p className="mt-3">{t.body}</p>

        <label htmlFor="scale-digits" className="mt-6 block font-semibold">
          {t.digitsLabel}
        </label>
        <div className="mt-2 flex items-center gap-4">
          <input
            id="scale-digits"
            type="range"
            min={MIN_DIGITS}
            max={MAX_DIGITS}
            value={digits}
            onChange={(event) => setDigits(Number(event.target.value))}
            aria-valuetext={t.digitsValue(digits)}
            className="h-11 w-full max-w-xs accent-ink"
          />
          <span className="font-mono tabular-nums">{digits}</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {t.presets.map((preset) => (
            <button
              key={preset.digits}
              type="button"
              aria-pressed={digits === preset.digits}
              onClick={() => setDigits(preset.digits)}
              className="min-h-11 rounded-md border px-3 text-sm font-semibold transition-colors aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper not-aria-pressed:border-grid not-aria-pressed:hover:border-ink"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-sm text-muted">
          {t.digitsValue(digits)}, {t.estimateLabel}
        </p>
        <p aria-live="polite" className="mt-1 text-3xl font-bold tracking-tight lg:text-4xl">
          {durationText(logSeconds)}
        </p>

        {/* 로그 눈금 시간 막대 */}
        <div aria-hidden className="mt-8">
          <div className="relative h-3 rounded-full bg-grid">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-ink transition-[width] duration-300 motion-reduce:transition-none"
              style={{ width: `${fill * 100}%` }}
            />
          </div>
          <div className="relative mt-2 h-10 text-xs text-muted">
            {TICKS.map((tick) => (
              <span
                key={tick.label}
                className="absolute -translate-x-1/2 whitespace-nowrap pt-2 before:absolute before:top-0 before:left-1/2 before:h-1.5 before:w-px before:bg-muted"
                style={{ left: `${(tick.log10 / LOG_MAX) * 100}%` }}
              >
                {tick.label}
              </span>
            ))}
          </div>
        </div>

        <p className="mt-4 text-sm text-muted">{t.approx}</p>
      </div>
    </div>
  )
}
