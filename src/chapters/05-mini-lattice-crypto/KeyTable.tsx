import { chapter05 } from '../../content/chapter05'
import type { KeyMaterial, PublicKey } from '../../crypto/toyLwe'
import { formatSigned } from '../../lib/format'

const text = chapter05.table

/** 공개 열쇠 (A, b)와 숨은 잡음 e. 행마다 암호문에 더할지 고를 수 있다. */
export function KeyTable({
  material,
  publicKey,
  subset,
  onToggleRow,
}: {
  material: KeyMaterial
  publicKey: PublicKey
  subset: readonly number[]
  onToggleRow: (row: number) => void
}) {
  const n = material.s.length

  return (
    <div>
      <table className="w-full border-collapse font-mono text-[0.9375rem] tabular-nums">
        <caption className="mb-3 text-left font-sans font-semibold">{text.caption}</caption>
        <thead className="font-sans text-sm text-muted">
          <tr className="border-b border-grid">
            <th scope="col" className="py-2 pr-2 text-left font-normal">
              {text.pick}
            </th>
            <th scope="col" className="sr-only">
              {text.rowHeader}
            </th>
            <th scope="colgroup" colSpan={n} className="py-2 text-center font-semibold text-ink">
              A
            </th>
            <th scope="col" className="border-l border-grid py-2 text-center font-semibold text-ink">
              b
            </th>
            <th scope="col" className="border-l border-dashed border-grid py-2 pl-2 text-center font-normal">
              {text.noiseHeader}
            </th>
          </tr>
        </thead>
        <tbody>
          {publicKey.A.map((row, i) => {
            const picked = subset.includes(i)
            return (
              <tr
                key={i}
                className={`border-b border-grid transition-colors ${picked ? 'bg-key-soft' : ''}`}
              >
                <td className="py-1.5 pr-2">
                  <label className="flex min-h-11 cursor-pointer items-center gap-2 font-sans text-sm">
                    <input
                      type="checkbox"
                      checked={picked}
                      onChange={() => onToggleRow(i)}
                      aria-label={text.pickLabel(i)}
                      className="size-4 accent-ink"
                    />
                    <span aria-hidden className="text-muted">
                      {text.row(i)}
                    </span>
                  </label>
                </td>
                <th scope="row" className="sr-only">
                  {text.row(i)}
                </th>
                {row.map((value, j) => (
                  <td key={j} className="px-2 text-right">
                    {value}
                  </td>
                ))}
                <td className="border-l border-grid px-3 text-right font-semibold">{publicKey.b[i]}</td>
                <td className="border-l border-dashed border-grid pl-3 text-right text-muted">
                  {formatSigned(material.e[i])}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <p className="mt-3 text-sm text-muted">{text.noiseNote}</p>
    </div>
  )
}
