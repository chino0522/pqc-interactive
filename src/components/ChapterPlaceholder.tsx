import { ui } from '../content/ui'

/** 실습을 아직 만들지 않은 장에 임시로 들어가는 안내. */
export function ChapterPlaceholder() {
  return (
    <div className="rounded-xl border-2 border-dashed border-grid px-5 py-8">
      <p className="font-semibold">{ui.placeholder.title}</p>
      <p className="mt-1 text-muted">{ui.placeholder.body}</p>
    </div>
  )
}
