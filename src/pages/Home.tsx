import { Link } from 'react-router'
import { Hero3D } from '../components/Hero3D'
import { chapterPath, chapters } from '../content/chapters'
import { ui } from '../content/ui'

export function Home() {
  return (
    <>
      <section className="grid items-center gap-8 pt-8 lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-4 lg:pt-0">
        <div className="lg:pb-24">
          <h1 className="max-w-[16ch] text-4xl font-bold tracking-tight sm:text-5xl xl:text-6xl">
            {ui.home.headline}
          </h1>
          <p className="mt-6 max-w-[36ch] text-lg text-muted xl:text-xl">{ui.home.intro}</p>
          <Link
            to={chapterPath(chapters[0])}
            className="mt-10 inline-flex min-h-12 items-center rounded-lg bg-ink px-7 text-lg font-semibold text-paper transition-colors hover:bg-ink/80"
          >
            {ui.home.start}
          </Link>
        </div>

        <Hero3D />
      </section>

      <section aria-labelledby="toc-heading" className="mt-20 lg:mt-12">
        <h2 id="toc-heading" className="text-2xl font-bold">
          {ui.home.tocHeading}
        </h2>
        <p className="mt-2 text-muted">{ui.home.tocIntro}</p>

        <ol className="mt-8 grid border-t border-l border-grid sm:grid-cols-2 lg:grid-cols-3">
          {chapters.map((chapter) => (
            <li key={chapter.slug} className="border-r border-b border-grid">
              <Link
                to={chapterPath(chapter)}
                className="flex h-full flex-col bg-paper/70 p-6 transition-colors hover:bg-key-soft"
              >
                <span className="text-4xl font-bold text-key tabular-nums" aria-hidden>
                  {chapter.number}
                </span>
                <span className="mt-4 text-lg font-semibold">
                  <span className="sr-only">{ui.chapter.chapterNumber(chapter.number)}: </span>
                  {chapter.title}
                </span>
                <span className="mt-2 flex-1 leading-relaxed text-muted">{chapter.summary}</span>
                <span className="mt-4 text-sm text-muted">{ui.chapter.duration(chapter.minutes)}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
