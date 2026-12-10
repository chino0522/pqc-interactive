import { useMemo, useState } from 'react'
import { Callout } from '../../components/Callout'
import { MoreInfo } from '../../components/MoreInfo'
import { Quiz } from '../../components/Quiz'
import { Segmented } from '../../components/Segmented'
import { chapter05 } from '../../content/chapter05'
import { sources } from '../../content/sources'
import { ui } from '../../content/ui'
import { mod } from '../../crypto/mod'
import { createRng } from '../../crypto/random'
import {
  decrypt,
  DEFAULT_PARAMS,
  encryptWithSubset,
  noiseSum,
  publicKeyFrom,
  sampleKeyMaterial,
  sampleSubset,
  type Bit,
} from '../../crypto/toyLwe'
import { DecryptDial } from './DecryptDial'
import { FailureExperiment } from './FailureExperiment'
import { formatSigned } from '../../lib/format'
import { KeyTable } from './KeyTable'

const MAX_NOISE = 24
const BITS = [
  { value: 0 as Bit, label: '0' },
  { value: 1 as Bit, label: '1' },
]

export default function Chapter05() {
  const [seed, setSeed] = useState(1)
  const [noiseBound, setNoiseBound] = useState(DEFAULT_PARAMS.noiseBound)
  // 사용자가 직접 고친 비밀 열쇠. null이면 시드에서 뽑은 값을 쓴다.
  const [editedSecret, setEditedSecret] = useState<number[] | null>(null)
  const [bit, setBit] = useState<Bit>(1)
  const [shuffle, setShuffle] = useState(0)
  const [subset, setSubset] = useState(() => sampleSubset(DEFAULT_PARAMS.m, createRng(10_000)))

  const params = useMemo(() => ({ ...DEFAULT_PARAMS, noiseBound }), [noiseBound])
  const sampled = useMemo(() => sampleKeyMaterial(params, createRng(seed)), [params, seed])
  const material = useMemo(() => ({ ...sampled, s: editedSecret ?? sampled.s }), [sampled, editedSecret])
  const publicKey = useMemo(() => publicKeyFrom(params, material), [params, material])

  const encryption = subset.length > 0 ? encryptWithSubset(params, publicKey, bit, subset) : null
  const decryption = encryption ? decrypt(params, material.s, encryption) : null
  const hiddenNoise = noiseSum(material.e, subset)

  const newKey = () => {
    setSeed((x) => x + 1)
    setEditedSecret(null)
    reshuffle()
  }
  const reshuffle = () => {
    const next = shuffle + 1
    setShuffle(next)
    setSubset(sampleSubset(params.m, createRng(10_000 + next)))
  }
  const toggleRow = (row: number) =>
    setSubset((rows) => (rows.includes(row) ? rows.filter((r) => r !== row) : [...rows, row].sort((a, b) => a - b)))
  const editSecret = (index: number, raw: string) => {
    const value = mod(Math.trunc(Number(raw) || 0), params.q)
    setEditedSecret(material.s.map((x, i) => (i === index ? value : x)))
  }

  const t = chapter05

  return (
    <div>
      <p className="max-w-prose text-lg">{t.intro}</p>
      <Callout tone="warning">{t.toyWarning}</Callout>

      {/* 1·2단계: 왼쪽은 조작, 오른쪽은 공개 열쇠 표 */}
      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div className="space-y-12">
          <section aria-labelledby="key-heading">
            <h2 id="key-heading" className="text-2xl font-bold">
              1. {t.key.heading}
            </h2>
            <p className="mt-3">{t.key.body}</p>

            <fieldset className="mt-6">
              <legend className="font-semibold">{t.key.secretLabel}</legend>
              <p className="text-sm text-muted">{t.key.secretHint}</p>
              <div className="mt-3 flex gap-2">
                {material.s.map((value, i) => (
                  <input
                    key={i}
                    type="number"
                    min={0}
                    max={params.q - 1}
                    value={value}
                    onChange={(event) => editSecret(i, event.target.value)}
                    aria-label={t.key.secretInputLabel(i)}
                    className="h-12 w-18 rounded-lg border border-grid bg-paper-raised text-center font-mono text-lg tabular-nums"
                  />
                ))}
              </div>
            </fieldset>

            <div className="mt-6">
              <label htmlFor="noise-slider" className="font-semibold">
                {t.key.noiseLabel}
              </label>
              <div className="mt-2 flex items-center gap-4">
                <input
                  id="noise-slider"
                  type="range"
                  min={0}
                  max={MAX_NOISE}
                  value={noiseBound}
                  onChange={(event) => setNoiseBound(Number(event.target.value))}
                  aria-valuetext={t.key.noiseValue(noiseBound)}
                  className="h-11 w-full max-w-xs accent-ink"
                />
                <span className="font-mono tabular-nums">±{noiseBound}</span>
              </div>
              <p className="mt-1 text-sm text-muted">{t.key.noiseValue(noiseBound)}</p>
            </div>

            <button
              type="button"
              onClick={newKey}
              className="mt-6 min-h-11 rounded-lg border border-ink px-5 font-semibold transition-colors hover:bg-key-soft"
            >
              {t.key.newKey}
            </button>
          </section>

          <section aria-labelledby="encrypt-heading">
            <h2 id="encrypt-heading" className="text-2xl font-bold">
              2. {t.encrypt.heading}
            </h2>
            <p className="mt-3">{t.encrypt.body}</p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <span className="font-semibold">{t.encrypt.bitLabel}</span>
              <Segmented label={t.encrypt.bitLabel} options={BITS} value={bit} onChange={setBit} />
              <button
                type="button"
                onClick={reshuffle}
                className="min-h-11 rounded-lg px-3 font-semibold text-muted underline-offset-4 hover:text-ink hover:underline"
              >
                {t.encrypt.reshuffle}
              </button>
            </div>

            {encryption ? (
              <dl className="mt-6 space-y-3">
                <Value label={t.encrypt.uLabel} value={`[${encryption.u.join(', ')}]`} />
                <Value label={t.encrypt.vLabel} value={String(encryption.v)} />
              </dl>
            ) : (
              <p className="mt-6 font-semibold">{t.encrypt.emptySubset}</p>
            )}
          </section>
        </div>

        <div className="lg:sticky lg:top-8 lg:self-start">
          <KeyTable material={material} publicKey={publicKey} subset={subset} onToggleRow={toggleRow} />
        </div>
      </div>

      {/* 3단계: 꺼내기 */}
      {encryption && decryption && (
        <section
          aria-labelledby="decrypt-heading"
          className="mt-16 grid items-center gap-10 border-t border-grid pt-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16"
        >
          <div>
            <h2 id="decrypt-heading" className="text-2xl font-bold">
              3. {t.decrypt.heading}
            </h2>
            <p className="mt-3">{t.decrypt.body}</p>
            <dl className="mt-6 space-y-3">
              <Value label={t.decrypt.innerLabel} value={String(decryption.innerProduct)} />
              <Value label={t.decrypt.dLabel} value={String(decryption.d)} />
              <Value label={t.decrypt.noiseSumLabel} value={formatSigned(hiddenNoise)} />
            </dl>

            <div aria-live="polite" className="mt-6">
              {decryption.bit === bit ? (
                <p className="flex gap-3 rounded-lg border border-key bg-key-soft px-4 py-3 font-semibold">
                  <span aria-hidden>✓</span>
                  {t.decrypt.success(bit)}
                </p>
              ) : (
                <p className="flex gap-3 rounded-lg border-2 border-dashed border-noise bg-noise-soft px-4 py-3 font-semibold">
                  <span aria-hidden>✗</span>
                  {t.decrypt.failure(bit, decryption.bit, hiddenNoise)}
                </p>
              )}
            </div>
          </div>

          <DecryptDial d={decryption.d} q={params.q} bit={bit} readBit={decryption.bit} />
        </section>
      )}

      <div className="mt-16 border-t border-grid pt-12">
        <FailureExperiment params={params} />
      </div>

      <div className="mt-12 max-w-3xl">
        <MoreInfo title={t.moreInfo.title}>
          <div className="space-y-3">
            {t.moreInfo.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="font-semibold">{t.moreInfo.limitTitle}</p>
            <p>{t.moreInfo.limit}</p>
            <p className="text-sm text-muted">
              {ui.sourcesHeading}:{' '}
              {[sources.fips203, sources.regev2005].map((source, i) => (
                <span key={source.id}>
                  {i > 0 && ', '}
                  <a href={source.url} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                    {source.title}
                  </a>
                </span>
              ))}
            </p>
          </div>
        </MoreInfo>
      </div>

      <Quiz items={t.quiz} />
    </div>
  )
}

function Value({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-grid pb-2">
      <dt className="text-muted">{label}</dt>
      <dd className="font-mono text-lg tabular-nums">{value}</dd>
    </div>
  )
}
