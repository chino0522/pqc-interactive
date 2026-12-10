import { Suspense } from 'react'
import { useParams } from 'react-router'
import { chapterComponents } from '../chapters/registry'
import { ChapterNav } from '../components/ChapterNav'
import { LatticeProgress } from '../components/LatticeProgress'
import { findChapter } from '../content/chapters'
import { ui } from '../content/ui'
import { NotFound } from './NotFound'

export function ChapterPage() {
  const { slug } = useParams()
  const chapter = findChapter(slug)
  const Content = slug ? chapterComponents[slug] : undefined

  if (!chapter || !Content) return <NotFound />

  return (
    <article className="mx-auto max-w-6xl">
      <div className="max-w-3xl">
        <LatticeProgress current={chapter} />
      </div>

      <header className="mt-8 mb-10">
        <p className="text-muted">
          {ui.chapter.chapterNumber(chapter.number)}, {ui.chapter.duration(chapter.minutes)}
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">{chapter.title}</h1>
        <p className="mt-4 max-w-prose text-lg">{chapter.summary}</p>
      </header>

      <Suspense fallback={<div className="h-40" aria-busy />}>
        <Content />
      </Suspense>

      <ChapterNav current={chapter} />
    </article>
  )
}
