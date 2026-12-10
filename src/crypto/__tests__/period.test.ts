import { describe, expect, it } from 'vitest'
import { modPow } from '../mod'
import { coprimeBases, factorFromPeriod, findPeriod, powerSeries } from '../period'

describe('powerSeries', () => {
  it('lists aˣ mod N from x = 0', () => {
    expect(powerSeries(7, 15, 6)).toEqual([1, 7, 4, 13, 1, 7])
  })
})

describe.each([15, 21, 35])('N = %i', (N) => {
  const bases = coprimeBases(N)

  it('finds the smallest period for every coprime base', () => {
    for (const a of bases) {
      const r = findPeriod(a, N)
      expect(modPow(a, r, N)).toBe(1)
      for (let k = 1; k < r; k++) expect(modPow(a, k, N)).not.toBe(1)
    }
  })

  it('turns every successful period into a non-trivial factorization', () => {
    for (const a of bases) {
      const outcome = factorFromPeriod(a, N)
      if (outcome.kind !== 'success') continue
      const [f1, f2] = outcome.factors
      expect(f1 * f2).toBe(N)
      expect(f1).toBeGreaterThan(1)
      expect(f2).toBeGreaterThan(1)
    }
  })

  it('has at least one base that succeeds', () => {
    expect(bases.some((a) => factorFromPeriod(a, N).kind === 'success')).toBe(true)
  })
})

describe('factorFromPeriod', () => {
  it('works through the classic example N = 15, a = 7', () => {
    expect(factorFromPeriod(7, 15)).toEqual({ kind: 'success', r: 4, y: 4, factors: [3, 5] })
  })

  it('reports an odd period', () => {
    // 4³ = 64 ≡ 1 (mod 21)이라 주기가 홀수(3)다
    expect(factorFromPeriod(4, 21)).toEqual({ kind: 'odd', r: 3 })
  })

  it('rejects a base that shares a factor with N', () => {
    expect(() => findPeriod(6, 15)).toThrow(RangeError)
  })
})
