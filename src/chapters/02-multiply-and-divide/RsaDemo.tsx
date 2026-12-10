import { useMemo, useState } from 'react'
import { Callout } from '../../components/Callout'
import { chapter02 } from '../../content/chapter02'
import { rsaDecrypt, rsaEncrypt, rsaKeyFrom, type RsaKey } from '../../crypto/toyRsa'

const t = chapter02.rsa

export function RsaDemo({ picked }: { picked: number[] }) {
  const [message, setMessage] = useState(42)

  const key = useMemo<RsaKey | null>(() => {
    if (picked.length < 2) return null
    try {
      return rsaKeyFrom(picked[0], picked[1])
    } catch {
      return null
    }
  }, [picked])

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
      <div>
        <h2 className="text-2xl font-bold">4. {t.heading}</h2>
        <p className="mt-3">{t.body}</p>
        <Callout tone="warning">{t.toyWarning}</Callout>
      </div>

      <div>
        {picked.length < 2 ? (
          <p className="rounded-xl border-2 border-dashed border-grid px-5 py-6 font-semibold">{t.needPrimes}</p>
        ) : !key ? (
          <p className="rounded-xl border-2 border-dashed border-grid px-5 py-6 font-semibold">{t.tooSmall}</p>
        ) : (
          <KeyDetails keyPair={key} message={Math.min(message, key.n - 1)} onMessage={setMessage} />
        )}
      </div>
    </div>
  )
}

function KeyDetails({ keyPair, message, onMessage }: { keyPair: RsaKey; message: number; onMessage: (m: number) => void }) {
  const cipher = rsaEncrypt(keyPair, message)
  const decrypted = rsaDecrypt(keyPair, cipher)

  return (
    <div>
      <dl className="space-y-3">
        <Row label={t.publicLabel} value={`(${keyPair.n}, ${keyPair.e})`} />
        <Row label={t.secretLabel} value={String(keyPair.d)} />
      </dl>

      <label htmlFor="rsa-message" className="mt-6 block font-semibold">
        {t.messageLabel}
      </label>
      <input
        id="rsa-message"
        type="number"
        min={0}
        max={keyPair.n - 1}
        value={message}
        onChange={(event) => onMessage(Math.max(0, Math.trunc(Number(event.target.value) || 0)))}
        className="mt-2 h-11 w-40 rounded-lg border border-grid bg-paper-raised px-3 font-mono text-lg tabular-nums"
      />
      <p className="mt-1 text-sm text-muted">{t.messageHint(keyPair.n)}</p>

      <dl aria-live="polite" className="mt-6 space-y-3">
        <Row label={t.cipherLabel} value={String(cipher)} strong />
        <Row label={t.decryptedLabel} value={String(decrypted)} />
      </dl>
    </div>
  )
}

function Row({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-grid pb-2">
      <dt className="text-muted">{label}</dt>
      <dd className={`font-mono text-lg tabular-nums ${strong ? 'font-semibold' : ''}`}>{value}</dd>
    </div>
  )
}
