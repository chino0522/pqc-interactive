import { Link } from 'react-router'
import { chapterPath, chapters, type ChapterMeta } from '../content/chapters'
import { ui } from '../content/ui'

export function ChapterNav({ current }: { current: ChapterMeta }) {
  const index = chapters.findIndex((c) => c.slug === current.slug)
  const prev = chapters[index - 1]
  const next = chapters[index + 1]

  return (
    <nav aria-label={ui.chapter.navLabel} className="mt-16 grid grid-cols-2 gap-3 border-t border-grid pt-6">
      {prev ? (
        <NavLinkBox to={chapterPath(prev)} hint={ui.chapter.prev} title={prev.title} />
      ) : (
        <NavLinkBox to="/" hint={ui.chapter.toc} title={ui.siteName} />
      )}
      {next ? (
        <NavLinkBox to={chapterPath(next)} hint={ui.chapter.next} title={next.title} alignEnd />
      ) : (
        <NavLinkBox to="/" hint={ui.chapter.finish} title={ui.siteName} alignEnd />
      )}
    </nav>
  )
}

function NavLinkBox({
  to,
  hint,
  title,
  alignEnd = false,
}: {
  to: string
  hint: string
  title: string
  alignEnd?: boolean
}) {
  return (
    <Link
      to={to}
      className={`flex min-h-11 flex-col rounded-lg px-3 py-2 transition-colors hover:bg-key-soft ${
        alignEnd ? 'col-start-2 items-end text-right' : ''
      }`}
    >
      <span className="text-sm text-muted">{hint}</span>
      <span className="font-semibold leading-snug">{title}</span>
    </Link>
  )
}
