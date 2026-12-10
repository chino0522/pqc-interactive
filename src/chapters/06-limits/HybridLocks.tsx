import { useState } from 'react'
import { chapter06 } from '../../content/chapter06'

const t = chapter06.hybrid

type Row = { key: keyof typeof t.rows; locks: ('classic' | 'pq')[] }

// 각 방식이 거는 자물쇠. 하이브리드는 두 자물쇠를 모두 건다.
const ROWS: Row[] = [
  { key: 'classic', locks: ['classic'] },
  { key: 'pq', locks: ['pq'] },
  { key: 'hybrid', locks: ['classic', 'pq'] },
]

export function HybridLocks() {
  const [quantum, setQuantum] = useState(false)
  const [lattice, setLattice] = useState(false)
  const brokenLock = { classic: quantum, pq: lattice }

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
      <div>
        <h2 className="text-2xl font-bold">3. {t.heading}</h2>
        <p className="mt-3">{t.body}</p>

        <fieldset className="mt-6">
          <legend className="font-semibold">{t.eventsLabel}</legend>
          <div className="mt-3 space-y-2">
            <Toggle checked={quantum} onChange={setQuantum} label={t.events.quantum} />
            <Toggle checked={lattice} onChange={setLattice} label={t.events.lattice} />
          </div>
        </fieldset>
      </div>

      <div>
        <ul aria-live="polite" className="divide-y divide-grid border-y border-grid">
          {ROWS.map((row) => {
            // 하나라도 안 깨진 자물쇠가 있으면 안전하다
            const safe = row.locks.some((lock) => !brokenLock[lock])
            return (
              <li key={row.key} className="flex items-center gap-4 py-4">
                <div className="flex w-16 shrink-0 gap-1">
                  {row.locks.map((lock) => (
                    <Padlock key={lock} open={brokenLock[lock]} />
                  ))}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{t.rows[row.key].name}</p>
                  <p className="text-sm text-muted">{t.rows[row.key].detail}</p>
                </div>
                <p
                  className={`shrink-0 rounded-md px-3 py-1 font-semibold ${
                    safe ? 'bg-key-soft' : 'border-2 border-dashed border-noise bg-noise-soft'
                  }`}
                >
                  <span aria-hidden>{safe ? '✓ ' : '✗ '}</span>
                  {safe ? t.safe : t.broken}
                </p>
              </li>
            )
          })}
        </ul>
        {quantum && lattice && <p className="mt-4">{t.bothBroken}</p>}
      </div>
    </div>
  )
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-grid px-4 py-2 transition-colors has-checked:border-ink has-checked:bg-key-soft">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="size-4 accent-ink" />
      <span>{label}</span>
    </label>
  )
}

/** 자물쇠 아이콘. 열리면 고리가 들리고 몸통이 점선이 된다(색에 기대지 않는다). */
function Padlock({ open }: { open: boolean }) {
  return (
    <svg aria-hidden width="28" height="32" viewBox="0 0 28 32">
      <path
        d={open ? 'M8 14 V8 a6 6 0 0 1 12 0 V4' : 'M8 14 V9 a6 6 0 0 1 12 0 V14'}
        fill="none"
        strokeWidth="2.5"
        className={open ? 'stroke-noise' : 'stroke-ink'}
        transform={open ? 'translate(0 -2)' : undefined}
      />
      <rect
        x="4"
        y="14"
        width="20"
        height="16"
        rx="3"
        strokeWidth="2"
        strokeDasharray={open ? '3 2' : undefined}
        className={open ? 'fill-none stroke-noise' : 'fill-ink stroke-ink'}
      />
    </svg>
  )
}
