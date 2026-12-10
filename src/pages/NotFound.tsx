import { Link } from 'react-router'
import { ui } from '../content/ui'

export function NotFound() {
  return (
    <section className="py-16">
      <h1 className="text-2xl font-bold">{ui.notFound.title}</h1>
      <p className="mt-2 text-muted">{ui.notFound.body}</p>
      <Link
        to="/"
        className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-ink px-5 font-semibold text-paper"
      >
        {ui.notFound.back}
      </Link>
    </section>
  )
}
