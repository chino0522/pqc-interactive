import { motion } from 'framer-motion'
import { Link } from 'react-router'
import { chapterPath, chapters, type ChapterMeta } from '../content/chapters'
import { ui } from '../content/ui'

/**
 * 여섯 장을 격자점 한 줄로 보여주는 진행 표시줄.
 * 지나온 장은 채운 점, 지금 장은 열쇠색 점, 남은 장은 빈 점이다.
 */
export function LatticeProgress({ current }: { current: ChapterMeta }) {
  return (
    <nav aria-label={ui.chapter.progressLabel}>
      <ol className="relative flex justify-between">
        <span aria-hidden className="absolute inset-x-5 top-1/2 h-px -translate-y-1/2 bg-grid" />
        {chapters.map((chapter) => {
          const isCurrent = chapter.number === current.number
          const isDone = chapter.number < current.number
          const state = isCurrent ? ui.chapter.current : isDone ? ui.chapter.done : undefined
          const label = `${ui.chapter.chapterNumber(chapter.number)}: ${chapter.title}${state ? ` (${state})` : ''}`

          return (
            <li key={chapter.slug} className="relative">
              <Link
                to={chapterPath(chapter)}
                aria-label={label}
                aria-current={isCurrent ? 'step' : undefined}
                title={label}
                className="grid size-11 place-items-center rounded-full"
              >
                {isCurrent ? (
                  <motion.span
                    layoutId="lattice-progress-current"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="size-4 rounded-full bg-key ring-[6px] ring-key-soft"
                  />
                ) : (
                  <span
                    className={
                      isDone
                        ? 'size-3 rounded-full bg-muted'
                        : 'size-3 rounded-full border-2 border-muted/50 bg-paper'
                    }
                  />
                )}
              </Link>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
