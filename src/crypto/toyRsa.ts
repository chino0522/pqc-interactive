/**
 * 장난감 RSA. 작은 소수로 열쇠를 만들고, 곱하기는 쉽고 나누기(소인수분해)는 어렵다는 걸 보여준다.
 * ⚠️ 교육용 장난감 파라미터라 실제로는 안전하지 않다. 패딩 등 실제 RSA의 필수 요소도 없다.
 */
import { gcd, modInverse, modPow } from './mod'
import type { Rng } from './random'

export function isPrime(n: number): boolean {
  if (!Number.isInteger(n) || n < 2) return false
  if (n % 2 === 0) return n === 2
  for (let d = 3; d * d <= n; d += 2) if (n % d === 0) return false
  return true
}

export function primesBetween(min: number, max: number): number[] {
  const primes: number[] = []
  for (let n = Math.max(2, min); n <= max; n++) if (isPrime(n)) primes.push(n)
  return primes
}

/** [min, max] 안의 소수 하나. 범위 안에 소수가 있어야 한다. */
export function randomPrime(rng: Rng, min: number, max: number): number {
  for (let tries = 0; tries < 10_000; tries++) {
    const n = rng.int(min, max)
    if (isPrime(n)) return n
  }
  throw new RangeError(`no prime found in [${min}, ${max}]`)
}

export type RsaKey = {
  p: number
  q: number
  /** 공개: n = p·q */
  n: number
  /** 비밀: φ(n) = (p − 1)(q − 1) */
  phi: number
  /** 공개 지수 */
  e: number
  /** 비밀 지수 d = e⁻¹ mod φ(n) */
  d: number
}

const PUBLIC_EXPONENTS = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 65537]

export function rsaKeyFrom(p: number, q: number): RsaKey {
  if (!isPrime(p) || !isPrime(q) || p === q) throw new RangeError('p and q must be two different primes')
  const n = p * q
  const phi = (p - 1) * (q - 1)
  const e = PUBLIC_EXPONENTS.find((x) => x < phi && gcd(x, phi) === 1)
  if (e === undefined) throw new RangeError(`no public exponent fits φ = ${phi}`)
  return { p, q, n, phi, e, d: modInverse(e, phi) }
}

/** c = mᵉ mod n */
export function rsaEncrypt({ n, e }: Pick<RsaKey, 'n' | 'e'>, message: number): number {
  return modPow(message, e, n)
}

/** m = cᵈ mod n */
export function rsaDecrypt({ n, d }: Pick<RsaKey, 'n' | 'd'>, ciphertext: number): number {
  return modPow(ciphertext, d, n)
}

export type Factorization = {
  /** 찾은 두 인수 (작은 것 먼저). n이 소수면 null */
  factors: [number, number] | null
  /** 나눠 본 횟수 */
  divisions: number
}

/** 2부터 차례로 나눠 보는 가장 단순한 소인수분해 */
export function factorByTrialDivision(n: number): Factorization {
  let divisions = 0
  for (let d = 2; d * d <= n; d++) {
    divisions++
    if (n % d === 0) return { factors: [d, n / d], divisions }
  }
  return { factors: null, divisions }
}

const digitCount = (n: number) => String(n).length

/** 정확히 digits자리인 n = p·q (두 소수의 자릿수가 비슷하도록) */
export function semiprimeWithDigits(digits: number, rng: Rng): { n: number; p: number; q: number } {
  if (digits < 2 || digits > 15) throw new RangeError('digits must be between 2 and 15')
  const pDigits = Math.ceil(digits / 2)
  const qDigits = Math.max(1, digits - pDigits)
  for (;;) {
    const p = randomPrime(rng, 10 ** (pDigits - 1), 10 ** pDigits - 1)
    const q = randomPrime(rng, 10 ** (qDigits - 1), 10 ** qDigits - 1)
    if (p !== q && digitCount(p * q) === digits) return { n: p * q, p: Math.min(p, q), q: Math.max(p, q) }
  }
}
