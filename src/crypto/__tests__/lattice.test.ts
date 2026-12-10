import { describe, expect, it } from 'vitest'
import { combine, distance, latticePoints, nearestPoint, type Vec } from '../lattice'

const key = (v: Vec) => v.map((x) => x.toFixed(6)).join(',')

describe('combine', () => {
  it('adds integer multiples of the basis vectors', () => {
    expect(combine([[1, 0], [0, 2]], [3, -1])).toEqual([3, -2])
  })

  it('rejects a coefficient count that does not match the basis', () => {
    expect(() => combine([[1, 0], [0, 1]], [1])).toThrow(RangeError)
  })
})

describe('latticePoints', () => {
  it('enumerates every coefficient combination when the radius is large', () => {
    expect(latticePoints([[1, 0], [0, 1]], 1, 100)).toHaveLength(9)
  })

  it('drops points outside the radius', () => {
    const pts = latticePoints([[1, 0], [0, 1]], 2, 1)
    expect(pts.map((p) => key(p.position)).sort()).toEqual(
      ['-1.000000,0.000000', '0.000000,-1.000000', '0.000000,0.000000', '0.000000,1.000000', '1.000000,0.000000'].sort(),
    )
  })

  it('gives the same points for a good basis and a unimodular "bad" basis of it', () => {
    const good: Vec[] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
    // 대각선이 1인 상삼각 정수 행렬(행렬식 1)을 곱한 기저 → 같은 격자
    const bad: Vec[] = [good[0], combine(good, [2, 1, 0]), combine(good, [2, 1, 1])]
    const radius = 2.5
    const fromGood = new Set(latticePoints(good, 3, radius).map((p) => key(p.position)))
    const fromBad = new Set(latticePoints(bad, 8, radius).map((p) => key(p.position)))
    expect(fromBad).toEqual(fromGood)
  })
})

describe('nearestPoint', () => {
  it('finds the lattice point a small noise vector was added to', () => {
    const basis: Vec[] = [[1, 0, 0.15], [0.2, 1, 0], [0, 0.25, 1]]
    const points = latticePoints(basis, 4, 3.2)
    const origin = combine(basis, [1, 1, 0])
    const target = [origin[0] + 0.22, origin[1] - 0.18, origin[2] + 0.2]
    expect(nearestPoint(points, target).coeffs).toEqual([1, 1, 0])
  })

  it('returns a point at zero distance when the target is on the lattice', () => {
    const points = latticePoints([[2, 1], [0, 3]], 3, 10)
    const target = combine([[2, 1], [0, 3]], [-1, 2])
    expect(distance(nearestPoint(points, target).position, target)).toBe(0)
  })
})
