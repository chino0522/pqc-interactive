import { lazy, Suspense, useState } from 'react'
import { ui } from '../content/ui'
import { useCan3D } from '../three/support'
import type { BasisKind } from '../three/scenes/LatticeHeroScene'
import { LatticeHero } from './LatticeHero'

// three.js는 이 장면을 처음 그릴 때만 불러온다.
const LatticeHeroScene = lazy(() => import('../three/scenes/LatticeHeroScene'))

const BASIS_KINDS: BasisKind[] = ['good', 'bad']

/** 랜딩 히어로의 3D 격자. 3D를 쓸 수 없으면 같은 내용의 2D 그림으로 대신한다. */
export function Hero3D() {
  const can3D = useCan3D()
  const [basis, setBasis] = useState<BasisKind>('good')
  const text = ui.home.scene

  if (!can3D) return <LatticeHero caption={ui.home.heroCaption} />

  return (
    <figure>
      <div className="h-[420px] lg:h-[600px]">
        <Suspense fallback={null}>
          <LatticeHeroScene basis={basis} label={text.label} />
        </Suspense>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-3">
        <div
          role="group"
          aria-label={text.basisLabel}
          className="inline-flex rounded-lg border border-grid bg-paper-raised p-1"
        >
          {BASIS_KINDS.map((kind) => (
            <button
              key={kind}
              type="button"
              aria-pressed={basis === kind}
              onClick={() => setBasis(kind)}
              className="min-h-10 rounded-md px-4 font-semibold transition-colors aria-pressed:bg-ink aria-pressed:text-paper not-aria-pressed:text-muted not-aria-pressed:hover:text-ink"
            >
              {text.basis[kind].button}
            </button>
          ))}
        </div>
        <p className="text-sm text-muted">{text.dragHint}</p>
      </div>

      <p aria-live="polite" className="mt-4 max-w-prose">
        {text.basis[basis].explain}
      </p>
      <figcaption className="mt-2 max-w-prose text-sm text-muted">{text.caption}</figcaption>
    </figure>
  )
}
