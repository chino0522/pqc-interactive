import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

// 장마다 따로 불러와서 첫 화면 번들을 가볍게 유지한다(특히 3D 장).
export const chapterComponents: Record<string, LazyExoticComponent<ComponentType>> = {
  'lock-and-key': lazy(() => import('./01-lock-and-key')),
  'multiply-and-divide': lazy(() => import('./02-multiply-and-divide')),
  'quantum-threat': lazy(() => import('./03-quantum-threat')),
  'noisy-equations': lazy(() => import('./04-noisy-equations')),
  'mini-lattice-crypto': lazy(() => import('./05-mini-lattice-crypto')),
  limits: lazy(() => import('./06-limits')),
}
