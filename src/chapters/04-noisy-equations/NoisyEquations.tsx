import { useMemo, useState } from 'react'
import { chapter04 } from '../../content/chapter04'
import { makeNoisySystem, solveMod } from '../../crypto/linear'
import { createRng } from '../../crypto/random'
import { formatSigned } from '../../lib/format'

const t = chapter04.equations
const Q = 97
const N = 3
const MAX_NOISE = 3
const VARIABLES = ['x', 'y', 'z']

export function NoisyEquations() {
  const [seed, setSeed] = useState(1)
  const [noiseBound, setNoiseBound] = useState(0)
  const [solved, setSolved] = useState<number[] | null>(null)

  const system = useMemo(() => makeNoisySystem(N, Q, noiseBound, createRng(seed)), [seed, noiseBound])
  const noiseIsZero = system.e.every((x) => x === 0)
  const correct = solved !== null && solved.every((x, i) => x === system.s[i])

  const changeNoise = (value: number) => {
    setNoiseBound(value)
    setSolved(null)
  }
  const newProblem = () => {
    setSeed((x) => x + 1)
    setSolved(null)
  }

  return (
    <section aria-labelledby="equations-heading" className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
      <div>
        <h2 id="equations-heading" className="text-2xl font-bold">
          1. {t.heading}
        </h2>
        <p className="mt-3">{t.body}</p>
        <p className="mt-2 text-muted">{t.then}</p>

        <div className="mt-6">
          <label htmlFor="equation-noise" className="font-semibold">
            {t.noiseLabel}
          </label>
          <div className="mt-2 flex items-center gap-4">
            <input
              id="equation-noise"
              type="range"
              min={0}
              max={MAX_NOISE}
              value={noiseBound}
              onChange={(event) => changeNoise(Number(event.target.value))}
              aria-valuetext={t.noiseValue(noiseBound)}
              className="h-11 w-full max-w-xs accent-ink"
            />
            <span className="font-mono tabular-nums">±{noiseBound}</span>
          </div>
          <p className="mt-1 text-sm text-muted">{t.noiseValue(noiseBound)}</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setSolved(solveMod(system.A, system.b, Q))}
            className="min-h-11 rounded-lg bg-ink px-6 font-semibold text-paper transition-colors hover:bg-ink/80"
          >
            {t.solve}
          </button>
          <button
            type="button"
            onClick={newProblem}
            className="min-h-11 rounded-lg border border-ink px-5 font-semibold transition-colors hover:bg-key-soft"
          >
            {t.newProblem}
          </button>
        </div>
      </div>

      <div>
        <div className="rounded-xl border border-grid bg-paper-raised px-6 py-5">
          <ol className="space-y-2 font-mono text-xl tabular-nums">
            {system.A.map((row, i) => (
              <li key={i}>
                {row.map((a, j) => `${a}${VARIABLES[j]}`).join(' + ')} = {system.b[i]}
              </li>
            ))}
          </ol>
          <p className="mt-3 text-sm text-muted">{t.modNote}</p>
        </div>

        <div aria-live="polite" className="mt-6">
          {solved && (
            <>
              <dl className="space-y-3">
                <Row label={t.solvedLabel} value={formatVector(solved)} strong />
                <Row label={t.secretLabel} value={formatVector(system.s)} />
                <Row label={t.noiseUsed} value={`[${system.e.map(formatSigned).join(', ')}]`} />
              </dl>
              <p
                className={`mt-5 flex gap-3 rounded-lg px-4 py-3 font-semibold ${
                  correct ? 'border border-key bg-key-soft' : 'border-2 border-dashed border-noise bg-noise-soft'
                }`}
              >
                <span aria-hidden>{correct ? '✓' : '✗'}</span>
                {correct ? (noiseBound > 0 && noiseIsZero ? t.noNoiseThisTime : t.success) : t.failure}
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

function formatVector(v: readonly number[]): string {
  return v.map((x, i) => `${VARIABLES[i]}=${x}`).join(', ')
}

function Row({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-grid pb-2">
      <dt className="text-muted">{label}</dt>
      <dd className={`font-mono text-lg tabular-nums ${strong ? 'font-semibold' : ''}`}>{value}</dd>
    </div>
  )
}
