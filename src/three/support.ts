import { useReducedMotion } from 'framer-motion'
import { useState } from 'react'

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'))
  } catch {
    return false
  }
}

/**
 * 3D 장면을 보여줘도 되는지. WebGL이 없거나 동작 줄이기를 켠 사용자에게는 2D 폴백을 쓴다.
 * three.js를 import하지 않으므로 첫 화면 번들에 넣어도 가볍다.
 */
export function useCan3D(): boolean {
  const reduceMotion = useReducedMotion()
  const [webgl] = useState(hasWebGL)
  return webgl && !reduceMotion
}
