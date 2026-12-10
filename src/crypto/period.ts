/**
 * 쇼어 알고리즘의 "고전" 부분. 주기 r만 알면 소인수가 나온다는 걸 보여준다.
 * 양자 컴퓨터가 하는 일은 r을 빨리 찾는 것뿐이고, 여기서는 그 r을 그냥 세어서 찾는다.
 */
import { gcd, modPow } from './mod'

/** aˣ mod N, x = 0 … count − 1 */
export function powerSeries(a: number, N: number, count: number): number[] {
  return Array.from({ length: count }, (_, x) => modPow(a, x, N))
}

/** aʳ ≡ 1 (mod N)인 가장 작은 r > 0. gcd(a, N) = 1이어야 한다. */
export function findPeriod(a: number, N: number): number {
  if (gcd(a, N) !== 1) throw new RangeError(`${a} and ${N} share a factor`)
  let value = a % N
  for (let r = 1; r <= N; r++) {
    if (value === 1) return r
    value = (value * a) % N
  }
  throw new RangeError('period not found')
}

/** 2 … N − 2 중 N과 서로소인 수 */
export function coprimeBases(N: number): number[] {
  return Array.from({ length: Math.max(0, N - 3) }, (_, i) => i + 2).filter((a) => gcd(a, N) === 1)
}

export type PeriodOutcome =
  | { kind: 'odd'; r: number }
  | { kind: 'minus-one'; r: number; y: number }
  | { kind: 'success'; r: number; y: number; factors: [number, number] }

/**
 * 주기 r에서 소인수 찾기.
 * r이 짝수이고 y = a^(r/2) mod N이 N − 1이 아니면, gcd(y − 1, N)과 gcd(y + 1, N)이 N의 인수다.
 */
export function factorFromPeriod(a: number, N: number): PeriodOutcome {
  const r = findPeriod(a, N)
  if (r % 2 === 1) return { kind: 'odd', r }
  const y = modPow(a, r / 2, N)
  if (y === N - 1) return { kind: 'minus-one', r, y }
  const f1 = gcd(y - 1, N)
  const f2 = gcd(y + 1, N)
  return { kind: 'success', r, y, factors: [Math.min(f1, f2), Math.max(f1, f2)] }
}
