import { AnimatePresence, motion } from 'framer-motion'
import { lazy, Suspense, useMemo, useState, type ReactNode } from 'react'
import { Segmented } from '../../components/Segmented'
import { chapter04 } from '../../content/chapter04'
import { combine, distance, type Vec } from '../../crypto/lattice'
import { GAME, integerCoefficientsIn, isSamePoint, makeRound, type Dim } from '../../crypto/latticeGame'
import { createRng } from '../../crypto/random'
import { useCan3D } from '../../three/support'
import { LatticeView2D } from './LatticeView2D'
import { ManyDimensions } from './ManyDimensions'

const LatticeGameScene = lazy(() => import('../../three/scenes/LatticeGameScene'))

const t = chapter04.game

type DimChoice = 2 | 3 | 768
type BasisKind = 'good' | 'bad'

type Walk = {
  coeffs: number[]
  trail: Vec[]
  steps: number
  submitted: boolean
}

const startWalk = (dim: Dim): Walk => {
  const zero = new Array<number>(dim).fill(0)
  return { coeffs: zero, trail: [zero], steps: 0, submitted: false }
}

export function LatticeGame() {
  const can3D = useCan3D()
  const [dim, setDim] = useState<DimChoice>(2)
  const [basisKind, setBasisKind] = useState<BasisKind>('good')
  const [roundSeed, setRoundSeed] = useState(1)
  const [walk, setWalk] = useState(() => startWalk(2))
  const [reveal, setReveal] = useState(false)

  const gameDim: Dim = dim === 3 ? 3 : 2
  const basis = GAME[gameDim][basisKind]
  const round = useMemo(() => makeRound(gameDim, createRng(roundSeed * 31 + gameDim)), [gameDim, roundSeed])
  const player = combine(basis, walk.coeffs)
  const myDistance = distance(player, round.target)
  const bestDistance = distance(round.nearest, round.target)
  const solved = isSamePoint(player, round.nearest)

  const restart = (nextDim: Dim) => {
    setWalk(startWalk(nextDim))
    setReveal(false)
  }
  const changeDim = (next: DimChoice) => {
    setDim(next)
    // 768차원 화면도 뒤에서는 2차원 게임 상태를 쓰므로 항상 차원에 맞게 초기화한다
    restart(next === 3 ? 3 : 2)
  }
  const changeBasis = (next: BasisKind) => {
    setBasisKind(next)
    setWalk(startWalk(gameDim))
  }
  const step = (i: number, sign: 1 | -1) =>
    setWalk((w) => {
      if (w.submitted) return w
      const coeffs = w.coeffs.map((c, j) => (j === i ? c + sign : c))
      return { ...w, coeffs, trail: [...w.trail, combine(basis, coeffs)], steps: w.steps + 1 }
    })
  const newRound = () => {
    setRoundSeed((x) => x + 1)
    restart(gameDim)
  }

  const dimOptions = ([2, 3, 768] as const)
    .filter((d) => d !== 3 || can3D)
    .map((d) => ({ value: d as DimChoice, label: t.dims[d] }))

  const viewProps = {
    basis,
    player,
    trail: walk.trail,
    target: round.target,
    nearest: round.nearest,
    reveal,
    label: t.viewLabel(gameDim, myDistance.toFixed(2)),
  }

  return (
    <section aria-labelledby="game-heading">
      <h2 id="game-heading" className="text-2xl font-bold">
        2. {t.heading}
      </h2>
      <p className="mt-3 max-w-prose">{t.body}</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-12">
        <div className="h-[320px] sm:h-[440px] lg:h-[540px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={dim}
              className="h-full"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              {dim === 768 ? (
                <ManyDimensions />
              ) : dim === 3 ? (
                <Suspense fallback={null}>
                  <LatticeGameScene {...viewProps} />
                </Suspense>
              ) : (
                <LatticeView2D {...viewProps} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="space-y-6">
          <Control label={t.dimLabel}>
            <Segmented label={t.dimLabel} options={dimOptions} value={dim} onChange={changeDim} />
            {!can3D && <p className="mt-2 text-sm text-muted">{t.no3D}</p>}
            {dim === 3 && <p className="mt-2 text-sm text-muted">{t.dragHint}</p>}
          </Control>

          {dim !== 768 && (
            <>
              <Control label={t.basisLabel}>
                <Segmented
                  label={t.basisLabel}
                  options={[
                    { value: 'good' as const, label: t.basis.good },
                    { value: 'bad' as const, label: t.basis.bad },
                  ]}
                  value={basisKind}
                  onChange={changeBasis}
                />
              </Control>

              <Control label={t.stepsHeading}>
                <div className="grid max-w-xs gap-2">
                  {basis.map((_, i) => (
                    <div key={i} className="grid grid-cols-2 gap-2">
                      {([-1, 1] as const).map((sign) => (
                        <button
                          key={sign}
                          type="button"
                          onClick={() => step(i, sign)}
                          disabled={walk.submitted}
                          aria-label={t.stepAria(i, sign)}
                          className="min-h-11 rounded-lg border border-grid bg-paper-raised font-mono text-lg font-semibold transition-colors hover:border-ink disabled:opacity-40"
                        >
                          {t.stepLabel(i, sign)}
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </Control>

              <dl className="grid max-w-xs grid-cols-2 gap-4">
                <div>
                  <dt className="text-sm text-muted">{t.distanceLabel}</dt>
                  <dd className="font-mono text-2xl tabular-nums">{myDistance.toFixed(2)}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted">{t.stepsLabel}</dt>
                  <dd className="font-mono text-2xl tabular-nums">{walk.steps}</dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-2">
                {walk.submitted ? (
                  <button type="button" onClick={newRound} className={primaryButton}>
                    {t.newRound}
                  </button>
                ) : (
                  <button type="button" onClick={() => { setWalk((w) => ({ ...w, submitted: true })); setReveal(true) }} className={primaryButton}>
                    {t.submit}
                  </button>
                )}
                <button type="button" onClick={() => setWalk(startWalk(gameDim))} className={secondaryButton}>
                  {t.reset}
                </button>
                <button type="button" aria-pressed={reveal} onClick={() => setReveal((r) => !r)} className={secondaryButton}>
                  {reveal ? t.hide : t.reveal}
                </button>
              </div>

              <div aria-live="polite">
                {walk.submitted && (
                  <div className="space-y-2">
                    <p
                      className={`flex gap-3 rounded-lg px-4 py-3 font-semibold ${
                        solved ? 'border border-key bg-key-soft' : 'border-2 border-dashed border-noise bg-noise-soft'
                      }`}
                    >
                      <span aria-hidden>{solved ? '✓' : '✗'}</span>
                      {solved ? t.success(walk.steps) : t.failure(myDistance.toFixed(2), bestDistance.toFixed(2))}
                    </p>
                    <p className="text-sm text-muted">
                      {t.route(
                        integerCoefficientsIn(GAME[gameDim].good, round.nearest).join(', '),
                        integerCoefficientsIn(GAME[gameDim].bad, round.nearest).join(', '),
                      )}
                    </p>
                    {basisKind === 'good' && <p className="text-sm">{t.badHint}</p>}
                  </div>
                )}
              </div>

              <Legend />
            </>
          )}
        </div>
      </div>
    </section>
  )
}

const primaryButton = 'min-h-11 rounded-lg bg-ink px-5 font-semibold text-paper transition-colors hover:bg-ink/80'
const secondaryButton = 'min-h-11 rounded-lg border border-grid px-4 font-semibold transition-colors hover:border-ink'

function Control({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-2 font-semibold">{label}</p>
      {children}
    </div>
  )
}

function Legend() {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted">
      <li className="flex items-center gap-2">
        <svg aria-hidden width="20" height="20" viewBox="0 0 20 20">
          <circle cx="10" cy="10" r="3" className="fill-noise" />
          <circle cx="10" cy="10" r="7.5" fill="none" strokeWidth="1.8" className="stroke-noise" />
        </svg>
        {t.legend.target}
      </li>
      <li className="flex items-center gap-2">
        <svg aria-hidden width="20" height="20" viewBox="0 0 20 20">
          <rect x="5" y="5" width="10" height="10" transform="rotate(45 10 10)" className="fill-ink" />
        </svg>
        {t.legend.player}
      </li>
      <li className="flex items-center gap-2">
        <svg aria-hidden width="20" height="20" viewBox="0 0 20 20">
          <circle cx="10" cy="10" r="6" className="fill-key" />
        </svg>
        {t.legend.nearest}
      </li>
      <li className="flex items-center gap-2">
        <svg aria-hidden width="20" height="20" viewBox="0 0 20 20">
          <circle cx="10" cy="10" r="3.5" className="fill-lattice" />
        </svg>
        {t.legend.lattice}
      </li>
    </ul>
  )
}
