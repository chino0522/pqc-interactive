import type { ReactNode } from 'react'

type Tone = 'note' | 'warning'

const toneClass: Record<Tone, string> = {
  note: 'border-key bg-key-soft',
  warning: 'border-noise bg-noise-soft',
}

const toneIcon: Record<Tone, string> = {
  note: 'ℹ️',
  warning: '⚠️',
}

/** 본문 흐름에서 한 번 멈춰 읽어야 할 내용. 색만이 아니라 아이콘으로도 구분한다. */
export function Callout({ tone = 'note', children }: { tone?: Tone; children: ReactNode }) {
  return (
    <div role="note" className={`my-6 flex gap-3 rounded-r-lg border-l-4 px-4 py-3 ${toneClass[tone]}`}>
      <span aria-hidden className="shrink-0">
        {toneIcon[tone]}
      </span>
      <div>{children}</div>
    </div>
  )
}
