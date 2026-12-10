/**
 * 장난감 Regev(LWE) 암호. 1비트를 암호화한다.
 * ⚠️ 교육용 장난감 파라미터라 실제로는 안전하지 않다.
 *
 * 모든 함수는 UI가 단계별로 그릴 수 있도록 중간값을 함께 돌려준다.
 */
import { mod } from './mod'
import { createRng, type Rng } from './random'

export type Bit = 0 | 1

export type LweParams = {
  /** 모듈러스 */
  q: number
  /** 비밀 벡터 차원 */
  n: number
  /** 공개키 행 수 */
  m: number
  /** 잡음 eᵢ는 [-noiseBound, noiseBound]에서 고른다 */
  noiseBound: number
}

export const DEFAULT_PARAMS: LweParams = { q: 97, n: 4, m: 8, noiseBound: 1 }

export type KeyMaterial = {
  /** m×n 랜덤 행렬 (mod q) */
  A: number[][]
  /** 비밀 키 */
  s: number[]
  /** 작은 잡음. 원래는 아무도 모르는 값이다. */
  e: number[]
}

export type PublicKey = { A: number[][]; b: number[] }

export type Ciphertext = { u: number[]; v: number }

export type Encryption = Ciphertext & {
  bit: Bit
  /** 더한 행 번호들 */
  subset: number[]
}

export type Decryption = {
  /** ⟨u, s⟩ mod q */
  innerProduct: number
  /** d = v − ⟨u, s⟩ mod q */
  d: number
  /** 원형으로 잰 0까지의 거리 min(d, q − d) */
  distanceToZero: number
  /** 원형으로 잰 ⌊q/2⌋까지의 거리 */
  distanceToHalf: number
  bit: Bit
}

export function half(q: number): number {
  return Math.floor(q / 2)
}

export function dot(a: readonly number[], b: readonly number[], q: number): number {
  let sum = 0
  for (let i = 0; i < a.length; i++) sum += a[i] * b[i]
  return mod(sum, q)
}

/** 원 위에서 잰 두 값의 거리 (mod q) */
export function circularDistance(a: number, b: number, q: number): number {
  const diff = mod(a - b, q)
  return Math.min(diff, q - diff)
}

/** A, s, e를 이 순서로 뽑는다. 순서가 고정이라 noiseBound만 바꾸면 A와 s는 그대로다. */
export function sampleKeyMaterial(params: LweParams, rng: Rng): KeyMaterial {
  const { q, n, m, noiseBound } = params
  const A = Array.from({ length: m }, () => Array.from({ length: n }, () => rng.int(0, q - 1)))
  const s = Array.from({ length: n }, () => rng.int(0, q - 1))
  const e = Array.from({ length: m }, () => rng.int(-noiseBound, noiseBound))
  return { A, s, e }
}

/** b = A·s + e (mod q) */
export function publicKeyFrom(params: LweParams, { A, s, e }: KeyMaterial): PublicKey {
  return { A, b: A.map((row, i) => mod(dot(row, s, params.q) + e[i], params.q)) }
}

export function keyGen(params: LweParams, rng: Rng) {
  const material = sampleKeyMaterial(params, rng)
  return { ...material, publicKey: publicKeyFrom(params, material) }
}

/** 행마다 반반 확률로 고른 비어 있지 않은 부분집합 */
export function sampleSubset(m: number, rng: Rng): number[] {
  for (;;) {
    const subset = Array.from({ length: m }, (_, i) => i).filter(() => rng.next() < 0.5)
    if (subset.length > 0) return subset
  }
}

/** u = Σ_{i∈S} Aᵢ, v = Σ_{i∈S} bᵢ + μ·⌊q/2⌋ (mod q) */
export function encryptWithSubset(
  params: LweParams,
  { A, b }: PublicKey,
  bit: Bit,
  subset: readonly number[],
): Encryption {
  const { q, n } = params
  const u = Array.from({ length: n }, (_, j) => mod(subset.reduce((sum, i) => sum + A[i][j], 0), q))
  const v = mod(subset.reduce((sum, i) => sum + b[i], 0) + bit * half(q), q)
  return { u, v, bit, subset: [...subset] }
}

export function encrypt(params: LweParams, publicKey: PublicKey, bit: Bit, rng: Rng): Encryption {
  return encryptWithSubset(params, publicKey, bit, sampleSubset(params.m, rng))
}

/** d = v − ⟨u, s⟩ (mod q). 0에 가까우면 0, q/2에 가까우면 1. */
export function decrypt(params: LweParams, s: readonly number[], { u, v }: Ciphertext): Decryption {
  const { q } = params
  const innerProduct = dot(u, s, q)
  const d = mod(v - innerProduct, q)
  const distanceToZero = circularDistance(d, 0, q)
  const distanceToHalf = circularDistance(d, half(q), q)
  return { innerProduct, d, distanceToZero, distanceToHalf, bit: distanceToZero <= distanceToHalf ? 0 : 1 }
}

/**
 * 선택한 행들의 잡음 합. d = μ·⌊q/2⌋ + (이 값) (mod q)가 되므로,
 * 이 값이 대략 q/4를 넘으면 복호화가 틀린다.
 */
export function noiseSum(e: readonly number[], subset: readonly number[]): number {
  return subset.reduce((sum, i) => sum + e[i], 0)
}

/** 시드 seed, seed+1, …로 trials번 왕복해서 복호화가 틀린 횟수를 센다. */
export function countFailures(params: LweParams, trials: number, seed = 1): number {
  let failures = 0
  for (let t = 0; t < trials; t++) {
    const rng = createRng(seed + t)
    const { s, publicKey } = keyGen(params, rng)
    const bit: Bit = rng.next() < 0.5 ? 0 : 1
    if (decrypt(params, s, encrypt(params, publicKey, bit, rng)).bit !== bit) failures++
  }
  return failures
}
