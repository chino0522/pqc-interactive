import { describe, expect, it } from 'vitest'
import { secondsToFactor } from '../factoringCost'
import { gcd, mod, modPow } from '../mod'
import { createRng } from '../random'
import {
  factorByTrialDivision,
  isPrime,
  primesBetween,
  rsaDecrypt,
  rsaEncrypt,
  rsaKeyFrom,
  semiprimeWithDigits,
} from '../toyRsa'

describe('isPrime', () => {
  it('matches the primes below 50', () => {
    expect(primesBetween(0, 50)).toEqual([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47])
  })

  it('rejects non-integers and small values', () => {
    expect([isPrime(1), isPrime(0), isPrime(-7), isPrime(7.5)]).toEqual([false, false, false, false])
  })
})

describe('modPow', () => {
  it('agrees with repeated multiplication', () => {
    for (let e = 0; e < 30; e++) {
      let expected = 1
      for (let i = 0; i < e; i++) expected = (expected * 7) % 143
      expect(modPow(7, e, 143)).toBe(expected)
    }
  })

  it('handles values whose square exceeds 2^53', () => {
    expect(modPow(999_999_937, 2, 1_000_000_007)).toBe(Number((999_999_937n * 999_999_937n) % 1_000_000_007n))
  })
})

describe('rsaKeyFrom', () => {
  it('builds e and d that are inverses mod φ(n)', () => {
    const key = rsaKeyFrom(61, 53)
    expect(key.n).toBe(3233)
    expect(key.phi).toBe(3120)
    expect(gcd(key.e, key.phi)).toBe(1)
    expect(mod(key.e * key.d, key.phi)).toBe(1)
  })

  it('rejects equal or non-prime inputs', () => {
    expect(() => rsaKeyFrom(11, 11)).toThrow(RangeError)
    expect(() => rsaKeyFrom(10, 13)).toThrow(RangeError)
  })
})

describe('round trip', () => {
  it('decrypts every message below n for several prime pairs', () => {
    for (const [p, q] of [
      [3, 11],
      [5, 7],
      [61, 53],
      [97, 89],
    ]) {
      const key = rsaKeyFrom(p, q)
      for (let m = 0; m < key.n; m++) expect(rsaDecrypt(key, rsaEncrypt(key, m))).toBe(m)
    }
  })
})

describe('factorization', () => {
  it('splits a semiprime into its two primes and counts divisions', () => {
    expect(factorByTrialDivision(3233)).toEqual({ factors: [53, 61], divisions: 52 })
  })

  it('returns null for a prime', () => {
    expect(factorByTrialDivision(97).factors).toBeNull()
  })

  it('generates semiprimes with exactly the requested digits', () => {
    for (let digits = 2; digits <= 12; digits++) {
      for (let seed = 0; seed < 20; seed++) {
        const { n, p, q } = semiprimeWithDigits(digits, createRng(seed))
        expect(String(n)).toHaveLength(digits)
        expect(isPrime(p) && isPrime(q) && p * q === n).toBe(true)
      }
    }
  })
})

describe('secondsToFactor', () => {
  it('reproduces the RSA-250 calibration point', () => {
    const years = secondsToFactor(250) / (365.25 * 24 * 3600)
    expect(years).toBeCloseTo(2700, 6)
  })

  it('grows with the number of digits', () => {
    for (let d = 20; d < 617; d += 20) expect(secondsToFactor(d + 20)).toBeGreaterThan(secondsToFactor(d))
  })
})
