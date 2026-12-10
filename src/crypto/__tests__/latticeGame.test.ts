import { describe, expect, it } from 'vitest'
import { combine, distance, latticePoints } from '../lattice'
import { coefficientsIn, GAME, integerCoefficientsIn, isSamePoint, makeRound, type Dim } from '../latticeGame'
import { createRng } from '../random'

const DIMS: Dim[] = [2, 3]

describe.each(DIMS)('%iD game', (dim) => {
  const { good, bad, noiseRadius } = GAME[dim]

  it('uses a bad basis that generates the same lattice', () => {
    // 서로의 기저 벡터를 정수 계수로 나타낼 수 있으면 같은 격자다
    for (const v of bad) {
      const c = coefficientsIn(good, v)
      c.forEach((x) => expect(Math.abs(x - Math.round(x))).toBeLessThan(1e-9))
    }
    for (const v of good) {
      const c = coefficientsIn(bad, v)
      c.forEach((x) => expect(Math.abs(x - Math.round(x))).toBeLessThan(1e-9))
    }
  })

  it('keeps the noise below half the shortest lattice distance', () => {
    const shortest = Math.min(
      ...latticePoints(good, 2, Infinity)
        .map((p) => Math.hypot(...p.position))
        .filter((d) => d > 0),
    )
    expect(noiseRadius).toBeLessThan(shortest / 2)
  })

  it('puts the target near a non-origin lattice point that is the true nearest', () => {
    for (let seed = 0; seed < 200; seed++) {
      const { target, nearest } = makeRound(dim, createRng(seed))
      expect(distance(target, nearest)).toBeLessThanOrEqual(noiseRadius + 1e-9)
      expect(nearest.every((x) => Math.abs(x) < 1e-9)).toBe(false)
      // 정답은 두 기저 모두에서 정수 계수로 걸어갈 수 있다
      for (const basis of [good, bad]) {
        expect(isSamePoint(combine(basis, integerCoefficientsIn(basis, nearest)), nearest)).toBe(true)
      }
    }
  })
})
