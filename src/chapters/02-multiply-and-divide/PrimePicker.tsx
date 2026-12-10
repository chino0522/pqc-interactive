import { chapter02 } from '../../content/chapter02'
import { primesBetween } from '../../crypto/toyRsa'

const t = chapter02.multiply
const PRIMES = primesBetween(2, 97)

/** 소수 두 개를 고른다. 이미 둘을 골랐으면 새로 누른 소수가 먼저 고른 것을 밀어낸다. */
export function PrimePicker({ picked, onChange }: { picked: number[]; onChange: (picked: number[]) => void }) {
  const toggle = (p: number) => {
    if (picked.includes(p)) onChange(picked.filter((x) => x !== p))
    else onChange(picked.length < 2 ? [...picked, p] : [picked[1], p])
  }
  const [p, q] = picked

  return (
    <div>
      <div role="group" aria-label={t.gridLabel} className="grid grid-cols-6 gap-1.5 sm:grid-cols-[repeat(13,minmax(0,1fr))]">
        {PRIMES.map((prime) => {
          const isPicked = picked.includes(prime)
          return (
            <button
              key={prime}
              type="button"
              aria-pressed={isPicked}
              aria-label={t.primeAria(prime, isPicked)}
              onClick={() => toggle(prime)}
              className="min-h-11 rounded-md border font-mono text-base tabular-nums transition-colors aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper not-aria-pressed:border-grid not-aria-pressed:bg-paper-raised not-aria-pressed:hover:border-ink"
            >
              {prime}
            </button>
          )
        })}
      </div>

      <p className="mt-3 text-sm text-muted">
        {picked.length === 0 ? t.pickFirst : picked.length === 1 ? t.pickSecond : t.pickAgain}
      </p>

      <p aria-live="polite" className="mt-6 font-mono text-4xl font-semibold tabular-nums lg:text-5xl">
        <span className={p ? '' : 'text-lattice'}>{p ?? '?'}</span>
        <span className="text-muted"> × </span>
        <span className={q ? '' : 'text-lattice'}>{q ?? '?'}</span>
        <span className="text-muted"> = </span>
        <span>{p && q ? p * q : '?'}</span>
      </p>
      {p && q && <p className="mt-2 text-muted">{t.instant}</p>}
    </div>
  )
}
