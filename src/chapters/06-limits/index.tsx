import { Link } from 'react-router'
import { Quiz } from '../../components/Quiz'
import { chapter06 } from '../../content/chapter06'
import { news, newsLastChecked } from '../../content/news'
import { sources } from '../../content/sources'
import { ui } from '../../content/ui'
import { HybridLocks } from './HybridLocks'

export default function Chapter06() {
  const t = chapter06

  return (
    <div>
      <p className="max-w-prose text-lg">{t.intro}</p>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">1. {t.proof.heading}</h2>
        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          {t.proof.points.map((point) => (
            <div key={point.title} className="border-l-2 border-ink pl-5">
              <p className="font-semibold">{point.title}</p>
              <p className="mt-2">{point.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 font-semibold">{t.proof.caveat}</p>
        <p className="mt-2 text-sm text-muted">
          {ui.sourcesHeading}:{' '}
          <a href={sources.regev2005.url} target="_blank" rel="noreferrer" className="underline underline-offset-2">
            {sources.regev2005.title}
          </a>
        </p>
      </section>

      <section className="mt-16 border-t border-grid pt-12">
        <h2 className="text-2xl font-bold">2. {t.failures.heading}</h2>
        <p className="mt-3 max-w-prose">{t.failures.body}</p>
        <ol className="mt-6 grid gap-6 lg:grid-cols-2">
          {t.failures.items.map((item) => (
            <li key={item.name} className="rounded-xl border-2 border-dashed border-noise px-6 py-5">
              <p className="text-sm text-muted">
                {item.when}, {item.kind}
              </p>
              <p className="mt-1 text-xl font-bold">
                <span aria-hidden>✗ </span>
                {item.name}
              </p>
              <p className="mt-2">{item.body}</p>
              <a href={item.source.url} target="_blank" rel="noreferrer" className="mt-1 inline-flex min-h-11 items-center text-sm text-muted underline underline-offset-2">
                {item.source.label}
              </a>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16 border-t border-grid pt-12">
        <HybridLocks />
      </section>

      <section className="mt-16 grid gap-10 border-t border-grid pt-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div>
          <h2 className="text-2xl font-bold">4. {t.agility.heading}</h2>
          <p className="mt-3">{t.agility.body}</p>
        </div>
        <div>
          <h2 className="text-2xl font-bold">5. {t.standards.heading}</h2>
          <table className="mt-4 w-full border-collapse text-left">
            <thead className="text-sm text-muted">
              <tr className="border-b border-grid">
                <th scope="col" className="py-2 pr-3 font-normal">{t.standards.columns.name}</th>
                <th scope="col" className="py-2 pr-3 font-normal">{t.standards.columns.job}</th>
                <th scope="col" className="py-2 pr-3 font-normal">{t.standards.columns.math}</th>
                <th scope="col" className="py-2 font-normal">{t.standards.columns.status}</th>
              </tr>
            </thead>
            <tbody>
              {t.standards.rows.map((row) => (
                <tr key={row.name} className="border-b border-grid">
                  <th scope="row" className="py-2.5 pr-3 font-mono font-semibold">{row.name}</th>
                  <td className="py-2.5 pr-3">{row.job}</td>
                  <td className="py-2.5 pr-3">{row.math}</td>
                  <td className="py-2.5 text-sm text-muted">{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-sm text-muted">{t.standards.note}</p>
        </div>
      </section>

      <section className="mt-16 border-t border-grid pt-12">
        <h2 className="text-2xl font-bold">6. {t.news.heading}</h2>
        <p className="mt-2 text-sm text-muted">{t.news.checked(newsLastChecked)}</p>
        <ol className="mt-6 max-w-4xl space-y-6">
          {news.map((item) => (
            <li key={item.date + item.title} className="grid gap-x-6 gap-y-1 lg:grid-cols-[7rem_1fr]">
              <time dateTime={item.date} className="font-mono text-sm text-muted tabular-nums">
                {item.date}
              </time>
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="mt-1">{item.body}</p>
                <a href={item.source.url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-sm text-muted underline underline-offset-2">
                  {item.source.label}
                </a>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <Quiz items={t.quiz} />

      <section className="mt-16 rounded-2xl bg-ink px-8 py-10 text-paper lg:px-12">
        <h2 className="text-2xl font-bold">{t.finish.heading}</h2>
        <p className="mt-3 max-w-prose text-lg opacity-90">{t.finish.body}</p>
        <Link to="/" className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-paper px-5 font-semibold text-ink transition-opacity hover:opacity-85">
          {t.finish.again}
        </Link>
      </section>
    </div>
  )
}
