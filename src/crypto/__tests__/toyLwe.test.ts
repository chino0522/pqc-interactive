import { describe, expect, it } from 'vitest'
import { createRng } from '../random'
import {
  circularDistance,
  countFailures,
  decrypt,
  DEFAULT_PARAMS,
  encrypt,
  encryptWithSubset,
  half,
  keyGen,
  noiseSum,
  publicKeyFrom,
  type Bit,
} from '../toyLwe'

describe('createRng', () => {
  it('is deterministic for a seed', () => {
    const a = createRng(42)
    const b = createRng(42)
    expect([a.next(), a.int(0, 96)]).toEqual([b.next(), b.int(0, 96)])
  })

  it('keeps int() within the inclusive range', () => {
    const rng = createRng(7)
    for (let i = 0; i < 1000; i++) {
      const x = rng.int(-3, 3)
      expect(x).toBeGreaterThanOrEqual(-3)
      expect(x).toBeLessThanOrEqual(3)
    }
  })
})

describe('keyGen', () => {
  it('produces values in range with the default parameters', () => {
    const { A, s, e, publicKey } = keyGen(DEFAULT_PARAMS, createRng(1))
    const { q, n, m, noiseBound } = DEFAULT_PARAMS
    expect(A).toHaveLength(m)
    A.forEach((row) => expect(row).toHaveLength(n))
    expect(s).toHaveLength(n)
    for (const x of [...A.flat(), ...s, ...publicKey.b]) {
      expect(x).toBeGreaterThanOrEqual(0)
      expect(x).toBeLessThan(q)
    }
    e.forEach((x) => expect(Math.abs(x)).toBeLessThanOrEqual(noiseBound))
  })

  it('keeps A and s when only the noise bound changes', () => {
    const small = keyGen(DEFAULT_PARAMS, createRng(5))
    const large = keyGen({ ...DEFAULT_PARAMS, noiseBound: 10 }, createRng(5))
    expect(large.A).toEqual(small.A)
    expect(large.s).toEqual(small.s)
  })
})

describe('round trip', () => {
  it.each([0, 1] as Bit[])('decrypts bit %i correctly for 1000 seeds with small noise', (bit) => {
    for (let seed = 0; seed < 1000; seed++) {
      const rng = createRng(seed)
      const { s, publicKey } = keyGen(DEFAULT_PARAMS, rng)
      expect(decrypt(DEFAULT_PARAMS, s, encrypt(DEFAULT_PARAMS, publicKey, bit, rng)).bit).toBe(bit)
    }
  })

  it('makes d equal μ·⌊q/2⌋ plus the noise of the chosen rows', () => {
    const params = { ...DEFAULT_PARAMS, noiseBound: 3 }
    const rng = createRng(11)
    const material = keyGen(params, rng)
    const subset = [0, 2, 5]
    const decrypted = decrypt(params, material.s, encryptWithSubset(params, material.publicKey, 1, subset))
    const expected = (((half(params.q) + noiseSum(material.e, subset)) % params.q) + params.q) % params.q
    expect(decrypted.d).toBe(expected)
  })

  it('fails sometimes once the noise sum can exceed q/4', () => {
    // 8행 × 잡음 최대 12 → 합이 최대 96이라 q/4 ≈ 24를 넘을 수 있다
    const failures = countFailures({ ...DEFAULT_PARAMS, noiseBound: 12 }, 1000)
    expect(failures).toBeGreaterThan(0)
  })

  it('never fails when the noise sum cannot reach q/4', () => {
    // 8행 × 잡음 최대 3 → 합이 최대 24 < 24.25
    expect(countFailures({ ...DEFAULT_PARAMS, noiseBound: 3 }, 1000)).toBe(0)
  })

  it('decrypts with no noise even when the secret key is edited by hand', () => {
    const params = { ...DEFAULT_PARAMS, noiseBound: 0 }
    const { A, e } = keyGen(params, createRng(3))
    const s = [0, 96, 50, 1]
    const publicKey = publicKeyFrom(params, { A, s, e })
    expect(decrypt(params, s, encryptWithSubset(params, publicKey, 0, [1, 3])).bit).toBe(0)
    expect(decrypt(params, s, encryptWithSubset(params, publicKey, 1, [1, 3])).bit).toBe(1)
  })
})

describe('circularDistance', () => {
  it('measures distance around the circle', () => {
    expect(circularDistance(1, 96, 97)).toBe(2)
    expect(circularDistance(48, 0, 97)).toBe(48)
    expect(circularDistance(0, 0, 97)).toBe(0)
  })
})
