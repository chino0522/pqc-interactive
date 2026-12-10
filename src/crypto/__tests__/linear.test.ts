import { describe, expect, it } from 'vitest'
import { makeNoisySystem, solveMod } from '../linear'
import { mod, modInverse } from '../mod'
import { createRng } from '../random'

describe('modInverse', () => {
  it('finds the inverse for every non-zero value mod 97', () => {
    for (let x = 1; x < 97; x++) expect(mod(x * modInverse(x, 97), 97)).toBe(1)
  })

  it('rejects zero', () => {
    expect(() => modInverse(0, 97)).toThrow(RangeError)
  })
})

describe('solveMod', () => {
  it('returns null for a singular system', () => {
    expect(solveMod([[1, 2], [2, 4]], [3, 6], 97)).toBeNull()
  })

  it('recovers the secret exactly when there is no noise', () => {
    for (let seed = 0; seed < 300; seed++) {
      const { A, s, b } = makeNoisySystem(3, 97, 0, createRng(seed))
      expect(solveMod(A, b, 97)).toEqual(s)
    }
  })

  it('always gives a wrong answer once any noise is non-zero', () => {
    let noisy = 0
    for (let seed = 0; seed < 300; seed++) {
      const { A, s, e, b } = makeNoisySystem(3, 97, 1, createRng(seed))
      if (e.every((x) => x === 0)) continue
      noisy++
      // A가 가역이므로 s' = s + A⁻¹e ≠ s
      expect(solveMod(A, b, 97)).not.toEqual(s)
    }
    expect(noisy).toBeGreaterThan(200)
  })
})
