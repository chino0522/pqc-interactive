import { MoreInfo } from '../../components/MoreInfo'
import { Quiz } from '../../components/Quiz'
import { chapter04 } from '../../content/chapter04'
import { sources } from '../../content/sources'
import { ui } from '../../content/ui'
import { LatticeGame } from './LatticeGame'
import { NoisyEquations } from './NoisyEquations'

export default function Chapter04() {
  return (
    <div>
      <p className="max-w-prose text-lg">{chapter04.intro}</p>

      <div className="mt-12">
        <NoisyEquations />
      </div>

      <div className="mt-16 border-t border-grid pt-12">
        <LatticeGame />
      </div>

      <div className="mt-12 max-w-3xl">
        <MoreInfo title={chapter04.moreInfo.title}>
          <div className="space-y-3">
            {chapter04.moreInfo.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="text-sm text-muted">
              {ui.sourcesHeading}:{' '}
              <a href={sources.fips203.url} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                {sources.fips203.title}
              </a>
            </p>
          </div>
        </MoreInfo>
      </div>

      <Quiz items={chapter04.quiz} />
    </div>
  )
}
