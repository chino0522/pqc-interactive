import type { ReactNode } from 'react'
import { ui } from '../content/ui'

/** 수식과 "이 비유의 한계"처럼 원하는 사람만 펼쳐 보는 내용. */
export function MoreInfo({ title = ui.moreInfo, children }: { title?: string; children: ReactNode }) {
  return (
    <details className="group my-6 rounded-lg border border-grid bg-paper-raised">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 px-4 font-semibold [&::-webkit-details-marker]:hidden">
        <span
          aria-hidden
          className="inline-block text-key transition-transform group-open:rotate-90 motion-reduce:transition-none"
        >
          ▸
        </span>
        {title}
      </summary>
      <div className="border-t border-grid px-4 py-3">{children}</div>
    </details>
  )
}
