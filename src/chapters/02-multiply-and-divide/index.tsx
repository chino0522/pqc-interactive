import { useState } from 'react'
import { MoreInfo } from '../../components/MoreInfo'
import { Quiz } from '../../components/Quiz'
import { chapter02 } from '../../content/chapter02'
import { sources } from '../../content/sources'
import { ui } from '../../content/ui'
import { FactorChallenge } from './FactorChallenge'
import { FactorScale } from './FactorScale'
import { PrimePicker } from './PrimePicker'
import { RsaDemo } from './RsaDemo'

export default function Chapter02() {
  const [picked, setPicked] = useState<number[]>([])
  const t = chapter02

  return (
    <div>
      <p className="max-w-prose text-lg">{t.intro}</p>

      <section className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div>
          <h2 className="text-2xl font-bold">1. {t.multiply.heading}</h2>
          <p className="mt-3">{t.multiply.body}</p>
        </div>
        <PrimePicker picked={picked} onChange={setPicked} />
      </section>

      <section className="mt-16 border-t border-grid pt-12">
        <FactorChallenge />
      </section>

      <section className="mt-16 border-t border-grid pt-12">
        <FactorScale />
      </section>

      <section className="mt-16 border-t border-grid pt-12">
        <RsaDemo picked={picked} />
      </section>

      <div className="mt-12 max-w-3xl">
        <MoreInfo title={t.moreInfo.title}>
          <div className="space-y-3">
            {t.moreInfo.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="text-sm text-muted">
              {ui.sourcesHeading}:{' '}
              <a href={sources.rsaNumbers.url} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                {sources.rsaNumbers.title}
              </a>
            </p>
          </div>
        </MoreInfo>
      </div>

      <Quiz items={t.quiz} />
    </div>
  )
}
