import { lazy, Suspense, useState } from 'react'
import { MoreInfo } from '../../components/MoreInfo'
import { Quiz } from '../../components/Quiz'
import { Segmented } from '../../components/Segmented'
import { chapter01 } from '../../content/chapter01'
import { useCan3D } from '../../three/support'
import { Mailbox2D } from './Mailbox2D'

const MailboxScene = lazy(() => import('../../three/scenes/MailboxScene'))

type Role = 'sender' | 'owner'

export default function Chapter01() {
  const can3D = useCan3D()
  const [role, setRole] = useState<Role>('sender')
  const [draft, setDraft] = useState<string>(chapter01.mailbox.letterDefault)
  const [letters, setLetters] = useState<string[]>([])
  const [open, setOpen] = useState(false)
  const [shakeKey, setShakeKey] = useState(0)
  const [insertKey, setInsertKey] = useState(0)
  const [status, setStatus] = useState<string | null>(null)
  const t = chapter01.mailbox

  // 편지가 실제로 투입구에 들어간 순간 (3D 애니메이션이 끝났을 때 또는 2D에서 바로)
  const receive = () => {
    const text = draft.trim() || t.letterDefault
    const next = [...letters, text]
    setLetters(next)
    setStatus(t.inserted(next.length))
  }
  const insert = () => (can3D ? setInsertKey((k) => k + 1) : receive())
  const tryDoor = () => {
    if (role === 'owner') {
      setOpen(!open)
      setStatus(open ? null : t.opened(letters.length))
    } else {
      setShakeKey((k) => k + 1)
      setStatus(t.locked)
    }
  }
  const changeRole = (next: Role) => {
    setRole(next)
    if (next === 'sender') setOpen(false)
    setStatus(null)
  }

  const label = t.sceneLabel(letters.length, open)

  return (
    <div>
      <p className="max-w-prose text-lg">{chapter01.intro}</p>

      <section aria-labelledby="mailbox-heading" className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-12">
        <div>
          <h2 id="mailbox-heading" className="text-2xl font-bold">
            1. {t.heading}
          </h2>
          <p className="mt-3">{t.body}</p>

          <div className="mt-6 space-y-5">
            <div>
              <p className="mb-2 font-semibold">{t.roleLabel}</p>
              <Segmented
                label={t.roleLabel}
                options={[
                  { value: 'sender' as const, label: t.roles.sender },
                  { value: 'owner' as const, label: t.roles.owner },
                ]}
                value={role}
                onChange={changeRole}
              />
            </div>

            <div>
              <label htmlFor="letter-text" className="font-semibold">
                {t.letterLabel}
              </label>
              <input
                id="letter-text"
                type="text"
                maxLength={60}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                className="mt-2 h-11 w-full max-w-sm rounded-lg border border-grid bg-paper-raised px-3"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={insert} className="min-h-11 rounded-lg bg-ink px-5 font-semibold text-paper transition-colors hover:bg-ink/80">
                {t.insert}
              </button>
              <button type="button" onClick={tryDoor} className="min-h-11 rounded-lg border border-ink px-5 font-semibold transition-colors hover:bg-key-soft">
                {open ? t.close : t.open}
              </button>
            </div>

            <p aria-live="polite" className="min-h-12">
              {status}
            </p>
          </div>
        </div>

        <div>
          <div className="h-[420px] lg:h-[520px]">
            {can3D ? (
              <Suspense fallback={null}>
                <MailboxScene
                  letterCount={letters.length}
                  open={open}
                  shakeKey={shakeKey}
                  insertKey={insertKey}
                  onInsert={receive}
                  onDoorClick={tryDoor}
                  label={label}
                />
              </Suspense>
            ) : (
              <Mailbox2D letterCount={letters.length} open={open} shakeKey={shakeKey} label={label} />
            )}
          </div>
          {can3D && <p className="mt-2 text-sm text-muted">{t.dragHint}</p>}

          {open && role === 'owner' && (
            <div className="mt-6">
              <p className="font-semibold">{t.inboxHeading}</p>
              {letters.length === 0 ? (
                <p className="mt-2 text-muted">{t.empty}</p>
              ) : (
                <ol className="mt-2 space-y-2">
                  {letters.map((letter, i) => (
                    <li key={i} className="rounded-lg border border-grid bg-paper-raised px-4 py-2">
                      <span aria-hidden className="mr-2 text-muted">✉</span>
                      {letter}
                    </li>
                  ))}
                </ol>
              )}
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="mapping-heading" className="mt-16 border-t border-grid pt-12">
        <h2 id="mapping-heading" className="text-2xl font-bold">
          2. {chapter01.mapping.heading}
        </h2>
        <table className="mt-6 w-full max-w-4xl border-collapse text-left">
          <thead className="text-sm text-muted">
            <tr className="border-b border-grid">
              <th scope="col" className="py-2 pr-4 font-normal">{chapter01.mapping.columns.analogy}</th>
              <th scope="col" className="py-2 pr-4 font-normal">{chapter01.mapping.columns.real}</th>
              <th scope="col" className="py-2 font-normal"><span className="sr-only">{chapter01.mapping.columns.note}</span></th>
            </tr>
          </thead>
          <tbody>
            {chapter01.mapping.rows.map((row) => (
              <tr key={row.real} className="border-b border-grid">
                <td className="py-3 pr-4">{row.analogy}</td>
                <th scope="row" className="py-3 pr-4 font-semibold">{row.real}</th>
                <td className="py-3 text-muted">{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-6 max-w-prose">{chapter01.mapping.where}</p>
        <p className="mt-3 max-w-prose font-semibold">{chapter01.mapping.next}</p>
      </section>

      <div className="mt-12 max-w-3xl">
        <MoreInfo title={chapter01.moreInfo.title}>
          <div className="space-y-3">
            {chapter01.moreInfo.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </MoreInfo>
      </div>

      <Quiz items={chapter01.quiz} />
    </div>
  )
}
