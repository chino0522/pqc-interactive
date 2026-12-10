import { useEffect, useState } from 'react'

const TOKENS = ['paper', 'ink', 'muted', 'lattice', 'key', 'noise'] as const

export type ThemeColors = Record<(typeof TOKENS)[number], string>

function readColors(): ThemeColors {
  const style = getComputedStyle(document.documentElement)
  return Object.fromEntries(
    TOKENS.map((token) => [token, style.getPropertyValue(`--${token}`).trim()]),
  ) as ThemeColors
}

/** CSS 색 토큰을 3D 재질에 쓰도록 읽어 온다. <html data-theme> 전환을 따라간다. */
export function useThemeColors(): ThemeColors {
  const [colors, setColors] = useState(readColors)

  useEffect(() => {
    const observer = new MutationObserver(() => setColors(readColors()))
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => observer.disconnect()
  }, [])

  return colors
}
