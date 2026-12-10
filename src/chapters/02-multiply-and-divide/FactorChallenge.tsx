import { useMemo, useState, type FormEvent } from 'react'
import { chapter02 } from '../../content/chapter02'
import { createRng } from '../../crypto/random'
import { factorByTrialDivision, semiprimeWithDigits } from '../../crypto/toyRsa'

const t = chapter02.factor
const MIN_DIGITS = 2
const MAX_DIGITS = 12

type Feedback = { kind: 'hit' | 'miss' | 'trivial'; text: string }

export function FactorChallenge() {
  const [digits, setDigits] = useState(4)
  const [seed, setSeed] = useState(1)
  const [guess, setGuess] = useState('')
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [computer, setComputer] = useState<string | null>(null)

  const { n } = useMemo(() => semiprimeWithDigits(digits, createRng(seed * 100 + digits)), [digits, seed])

  const resetAnswers = () => {
    setFeedback(null)
    setComputer(null)
    setGuess('')
  }

  const check = (event: FormEvent) => {
    event.preventDefault()
    const d = Math.trunc(Number(guess))
    if (!Number.isFinite(d) || d <= 1 || d >= n) {
      setFeedback({ kind: 'trivial', text: t.trivial })
    } else if (n % d === 0) {
      setFeedback({ kind: 'hit', text: t.divisible(n, d, n / d) })
    } else {
      setFeedback({ kind: 'miss', text: t.remainder(d, n % d) })
    }
  }

  const runComputer = () => {
    const start = performance.now()
    const { factors, divisions } = factorByTrialDivision(n)
    const ms = (performance.now() - start).toFixed(2)
    if (factors) setComputer(t.computerResult(divisions, factors[0], factors[1], ms))
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
      <div>
        <h2 className="text-2xl font-bold">2. {t.heading}</h2>
        <p className="mt-3">{t.body}</p>

        <label htmlFor="factor-digits" className="mt-6 block font-semibold">
          {t.digitsLabel}
        </label>
        <div className="mt-2 flex items-center gap-4">
          <input
            id="factor-digits"
            type="range"
            min={MIN_DIGITS}
            max={MAX_DIGITS}
            value={digits}
            onChange={(event) => {
              setDigits(Number(event.target.value))
              resetAnswers()
            }}
            className="h-11 w-full max-w-xs accent-ink"
          />
          <span className="font-mono tabular-nums">{digits}</span>
        </div>
        <p className="mt-1 text-sm text-muted">{t.hint}</p>
      </div>

      <div>
        <p className="font-mono text-4xl font-semibold tracking-tight tabular-nums lg:text-5xl">{n}</p>

        <form noValidate onSubmit={check} className="mt-6 flex flex-wrap items-end gap-3">
          <div>
            <label htmlFor="factor-guess" className="block text-sm text-muted">
              {t.guessLabel}
            </label>
            <input
              id="factor-guess"
              type="number"
              inputMode="numeric"
              min={2}
              value={guess}
              onChange={(event) => setGuess(event.target.value)}
              className="mt-1 h-11 w-40 rounded-lg border border-grid bg-paper-raised px-3 font-mono text-lg tabular-nums"
            />
          </div>
          <button type="submit" className="min-h-11 rounded-lg bg-ink px-5 font-semibold text-paper transition-colors hover:bg-ink/80">
            {t.check}
          </button>
          <button
            type="button"
            onClick={() => {
              setSeed((s) => s + 1)
              resetAnswers()
            }}
            className="min-h-11 rounded-lg border border-grid px-4 font-semibold transition-colors hover:border-ink"
          >
            {t.newNumber}
          </button>
        </form>

        <div aria-live="polite" className="mt-4 min-h-7">
          {feedback && (
            <p className={feedback.kind === 'hit' ? 'font-semibold' : 'text-muted'}>
              <span aria-hidden>{feedback.kind === 'hit' ? '✓ ' : ''}</span>
              {feedback.text}
            </p>
          )}
        </div>

        <div className="mt-6 border-t border-grid pt-6">
          <button
            type="button"
            onClick={runComputer}
            className="min-h-11 rounded-lg border border-ink px-5 font-semibold transition-colors hover:bg-key-soft"
          >
            {t.computer}
          </button>
          <p aria-live="polite" className="mt-3 min-h-7 tabular-nums">
            {computer}
          </p>
        </div>
      </div>
    </div>
  )
}
