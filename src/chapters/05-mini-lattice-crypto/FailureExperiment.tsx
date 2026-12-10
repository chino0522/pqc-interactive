import { useState } from 'react'
import { chapter05 } from '../../content/chapter05'
import { countFailures, type LweParams } from '../../crypto/toyLwe'

const text = chapter05.experiment
const TRIALS = 1000

export function FailureExperiment({ params }: { params: LweParams }) {
  const [result, setResult] = useState<{ failures: number; bound: number } | null>(null)

  return (
    <section aria-labelledby="experiment-heading">
      <h2 id="experiment-heading" className="text-2xl font-bold">
        4. {text.heading}
      </h2>
      <p className="mt-3 max-w-prose">{text.body}</p>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
        <button
          type="button"
          onClick={() => setResult({ failures: countFailures(params, TRIALS), bound: params.noiseBound })}
          className="min-h-11 rounded-lg bg-ink px-5 font-semibold text-paper transition-colors hover:bg-ink/80"
        >
          {text.run}
        </button>

        <div aria-live="polite" className="min-w-0 flex-1">
          {result && (
            <>
              <p className="font-semibold">{text.result(result.failures, result.bound)}</p>
              <div className="mt-2 h-2 max-w-md overflow-hidden rounded-full bg-grid" aria-hidden>
                <div
                  className="h-full bg-ink transition-[width] duration-500 motion-reduce:transition-none"
                  style={{ width: `${(result.failures / TRIALS) * 100}%` }}
                />
              </div>
              {result.failures === 0 && <p className="mt-2 text-sm text-muted">{text.hint}</p>}
            </>
          )}
        </div>
      </div>
    </section>
  )
}
