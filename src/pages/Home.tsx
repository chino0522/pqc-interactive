import { Link } from 'react-router'
import { LatticeHero } from '../components/LatticeHero'
import { chapterPath, chapters } from '../content/chapters'
import { ui } from '../content/ui'

export function Home() {
  return (
    <>
      <section className="pt-10 sm:pt-16">
        <h1 className="max-w-[18ch] text-4xl font-bold tracking-tight sm:text-5xl">
          {ui.home.headline}
        </h1>
        <p className="mt-5 max-w-prose text-lg text-muted">{ui.home.intro}</p>
        <Link
          to={chapterPath(chapters[0])}
          className="mt-8 inline-flex min-h-12 items-center rounded-lg bg-ink px-6 font-semibold text-paper transition-colors hover:bg-key"
        >
          {ui.home.start}
        </Link>
      </section>

      <LatticeHero caption={ui.home.heroCaption} />

      <section aria-labelledby="toc-heading">
        <h2 id="toc-heading" className="text-xl font-bold">
          {ui.home.tocHeading}
        </h2>
        <ol className="mt-4 border-t border-grid">
          {chapters.map((chapter) => (
            <li key={chapter.slug} className="border-b border-grid">
              <Link
                to={chapterPath(chapter)}
                className="grid grid-cols-[2.5rem_1fr] gap-x-2 py-4 transition-colors hover:bg-key-soft"
              >
                <span className="text-2xl font-bold text-key tabular-nums" aria-hidden>
                  {chapter.number}
                </span>
                <span>
                  <span className="block font-semibold">
                    <span className="sr-only">{ui.chapter.chapterNumber(chapter.number)}: </span>
                    {chapter.title}
                  </span>
                  <span className="mt-1 block text-[0.9375rem] leading-relaxed text-muted">
                    {chapter.summary}
                  </span>
                  <span className="mt-1 block text-sm text-muted">{ui.chapter.duration(chapter.minutes)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
