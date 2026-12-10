import { MotionConfig } from 'framer-motion'
import { useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { ui } from '../content/ui'

export function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    // reducedMotion="user": OS에서 동작 줄이기를 켠 사용자에게는 이동·크기 애니메이션을 끈다.
    <MotionConfig reducedMotion="user">
      <div className="mx-auto flex min-h-dvh max-w-2xl flex-col px-4 sm:px-6">
        <header className="flex h-14 items-center">
          <Link to="/" className="font-semibold tracking-tight">
            {ui.siteName}
          </Link>
        </header>
        <main className="flex-1 pb-16">
          <Outlet />
        </main>
      </div>
    </MotionConfig>
  )
}
