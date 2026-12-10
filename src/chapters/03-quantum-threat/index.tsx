import { useMemo, useState, type ReactNode } from 'react'
import { Callout } from '../../components/Callout'
import { Quiz } from '../../components/Quiz'
import { Segmented } from '../../components/Segmented'
import { chapter03 } from '../../content/chapter03'
import { sources } from '../../content/sources'
import { ui } from '../../content/ui'
import { gcd } from '../../crypto/mod'
import { coprimeBases, factorFromPeriod, powerSeries } from '../../crypto/period'
import { PeriodChart } from './PeriodChart'

const MODULI = [15, 21, 35] as const
const BAR_COUNT = 26

type Modulus = (typeof MODULI)[number]

export default function Chapter03() {
  const [N, setN] = useState<Modulus>(15)
  const [a, setA] = useState(2)
  const [selected, setSelected] = useState<number | null>(null)
  const [found, setFound] = useState(false)

  const bases = useMemo(() => coprimeBases(N), [N])
  const values = useMemo(() => powerSeries(a, N, BAR_COUNT), [a, N])
  const outcome = useMemo(() => factorFromPeriod(a, N), [a, N])
  const t = chapter03

  const reset = () => {
    setSelected(null)
    setFound(false)
  }
  const changeN = (next: Modulus) => {
    setN(next)
    setA(2) // 2는 15, 21, 35 모두와 서로소다
    reset()
  }
  const changeA = (next: number) => {
    setA(next)
    reset()
  }
  const pick = (x: number) => {
    setSelected(x)
    if (x === outcome.r) setFound(true)
  }

  let feedback: string | null = null
  if (selected !== null && !found) {
    if (selected === 0) feedback = t.pattern.start
    else if (values[selected] !== 1) feedback = t.pattern.notOne(selected, values[selected])
    else feedback = t.pattern.later
  }

  return (
    <div>
      <p className="max-w-prose text-lg">{t.intro}</p>

      <section aria-labelledby="pattern-heading" className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <h2 id="pattern-heading" className="text-2xl font-bold">
            1. {t.pattern.heading}
          </h2>
          <p className="mt-3">{t.pattern.body}</p>

          <div className="mt-6 space-y-5">
            <div>
              <p className="mb-2 font-semibold">{t.pattern.NLabel}</p>
              <Segmented
                label={t.pattern.NLabel}
                options={MODULI.map((m) => ({ value: m, label: String(m) }))}
                value={N}
                onChange={changeN}
              />
            </div>
            <div>
              <p className="mb-2 font-semibold">{t.pattern.aLabel}</p>
              <div role="group" aria-label={t.pattern.aLabel} className="flex flex-wrap gap-1.5">
                {bases.map((base) => (
                  <button
                    key={base}
                    type="button"
                    aria-pressed={a === base}
                    onClick={() => changeA(base)}
                    className="min-h-11 min-w-11 rounded-md border px-2 font-mono tabular-nums transition-colors aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper not-aria-pressed:border-grid not-aria-pressed:hover:border-ink"
                  >
                    {base}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div aria-live="polite" className="mt-6 min-h-12">
            {found ? (
              <p className="flex gap-3 rounded-lg border border-key bg-key-soft px-4 py-3 font-semibold">
                <span aria-hidden>✓</span>
                {t.pattern.found(a, outcome.r, N)}
              </p>
            ) : (
              feedback && <p className="text-muted">{feedback}</p>
            )}
          </div>
        </div>

        <PeriodChart a={a} N={N} values={values} period={found ? outcome.r : null} selected={selected} onSelect={pick} />
      </section>

      <section aria-labelledby="steps-heading" className="mt-16 border-t border-grid pt-12">
        <h2 id="steps-heading" className="text-2xl font-bold">
          2. {t.steps.heading}
        </h2>
        {!found ? (
          <p className="mt-3 text-muted">{t.steps.locked}</p>
        ) : (
          <ol className="mt-6 max-w-3xl space-y-4 font-mono text-lg tabular-nums">
            <Step n={1}>
              <span className="font-sans">{outcome.kind === 'odd' ? t.steps.odd(outcome.r) : t.steps.even(outcome.r)}</span>
            </Step>
            {outcome.kind !== 'odd' && (
              <Step n={2}>
                {t.steps.y(a, outcome.r, N, outcome.y)}
                {outcome.kind === 'minus-one' && <p className="mt-1 font-sans">{t.steps.minusOne(N)}</p>}
              </Step>
            )}
            {outcome.kind === 'success' && (
              <>
                <Step n={3}>
                  <p className="font-sans text-base text-muted">{t.steps.gcdIntro}</p>
                  <p className="mt-1">{t.steps.gcd('−', outcome.y, N, gcd(outcome.y - 1, N))}</p>
                  <p>{t.steps.gcd('+', outcome.y, N, gcd(outcome.y + 1, N))}</p>
                </Step>
                <Step n={4}>
                  <strong className="font-sans">
                    {t.steps.result(N, outcome.factors[0], outcome.factors[1])}
                  </strong>
                </Step>
              </>
            )}
          </ol>
        )}
      </section>

      <section aria-labelledby="quantum-heading" className="mt-16 grid gap-10 border-t border-grid pt-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
        <div>
          <h2 id="quantum-heading" className="text-2xl font-bold">
            3. {t.quantum.heading}
          </h2>
          <div className="mt-3 space-y-3">
            {t.quantum.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div>
          <div role="note" className="rounded-xl border-2 border-dashed border-noise px-5 py-4">
            <p className="font-semibold">
              <span aria-hidden>✗ </span>
              {t.quantum.mythTitle}
            </p>
            <p className="mt-2">{t.quantum.myth}</p>
          </div>
          <Callout tone="note">{t.quantum.aes}</Callout>
          <p className="text-sm text-muted">
            {ui.sourcesHeading}:{' '}
            {[sources.shor1994, sources.grover1996].map((source, i) => (
              <span key={source.id}>
                {i > 0 && ', '}
                <a href={source.url} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                  {source.title}
                </a>
              </span>
            ))}
          </p>
        </div>
      </section>

      <Quiz items={t.quiz} />
    </div>
  )
}

function Step({ n, children }: { n: number; children: ReactNode }) {
  return (
    <li className="grid grid-cols-[2rem_1fr] gap-3">
      <span className="font-sans font-bold text-muted">{n}</span>
      <div>{children}</div>
    </li>
  )
}
