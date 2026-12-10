/**
 * 시드를 받는 의사난수 생성기(mulberry32).
 * 데모를 재현하고 테스트를 결정적으로 만들기 위한 것이며, 암호학적으로 안전하지 않다.
 */
export type Rng = {
  /** [0, 1) 실수 */
  next(): number
  /** [min, max] 정수 (양 끝 포함) */
  int(min: number, max: number): number
}

export function createRng(seed: number): Rng {
  let state = seed >>> 0
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  return {
    next,
    int: (min, max) => min + Math.floor(next() * (max - min + 1)),
  }
}
