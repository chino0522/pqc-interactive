/**
 * mod q 연립방정식. 4장 "잡음 없는 방정식은 한 번에 풀린다"를 보여주는 데 쓴다.
 * q는 소수라고 가정한다.
 */
import { mod } from './mod'
import type { Rng } from './random'

/** x·y ≡ 1 (mod q)인 y. 없으면 RangeError. */
export function modInverse(x: number, q: number): number {
  // 확장 유클리드 호제법
  let [oldR, r] = [mod(x, q), q]
  let [oldS, s] = [1, 0]
  while (r !== 0) {
    const quotient = Math.floor(oldR / r)
    ;[oldR, r] = [r, oldR - quotient * r]
    ;[oldS, s] = [s, oldS - quotient * s]
  }
  if (oldR !== 1) throw new RangeError(`${x} has no inverse mod ${q}`)
  return mod(oldS, q)
}

/** 정사각 연립방정식 A·x = b (mod q)의 해. 해가 하나로 정해지지 않으면 null. */
export function solveMod(A: readonly (readonly number[])[], b: readonly number[], q: number): number[] | null {
  const n = A.length
  const rows = A.map((row, i) => [...row.map((x) => mod(x, q)), mod(b[i], q)])

  for (let col = 0; col < n; col++) {
    const pivot = rows.findIndex((row, i) => i >= col && row[col] !== 0)
    if (pivot === -1) return null
    ;[rows[col], rows[pivot]] = [rows[pivot], rows[col]]

    const inv = modInverse(rows[col][col], q)
    rows[col] = rows[col].map((x) => mod(x * inv, q))
    for (let i = 0; i < n; i++) {
      if (i === col || rows[i][col] === 0) continue
      const factor = rows[i][col]
      rows[i] = rows[i].map((x, j) => mod(x - factor * rows[col][j], q))
    }
  }
  return rows.map((row) => row[n])
}

export type NoisySystem = {
  A: number[][]
  /** 숨은 정답 */
  s: number[]
  e: number[]
  /** b = A·s + e (mod q) */
  b: number[]
}

/** 해가 하나로 정해지는(가역) n×n 계수 행렬로 잡음 섞인 방정식을 만든다. */
export function makeNoisySystem(n: number, q: number, noiseBound: number, rng: Rng): NoisySystem {
  for (;;) {
    const A = Array.from({ length: n }, () => Array.from({ length: n }, () => rng.int(1, q - 1)))
    if (solveMod(A, new Array<number>(n).fill(0), q) === null) continue
    const s = Array.from({ length: n }, () => rng.int(0, q - 1))
    const e = Array.from({ length: n }, () => rng.int(-noiseBound, noiseBound))
    const b = A.map((row, i) => mod(row.reduce((sum, a, j) => sum + a * s[j], 0) + e[i], q))
    return { A, s, e, b }
  }
}
