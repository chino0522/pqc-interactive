/**
 * 격자(lattice) 계산. 차원에 상관없이 동작하는 순수 함수만 둔다.
 * 격자 = 기저 벡터들의 정수 계수 조합으로 만들 수 있는 모든 점.
 */
export type Vec = readonly number[]

export type LatticePoint = {
  /** 기저 벡터에 곱한 정수 계수 */
  coeffs: readonly number[]
  position: Vec
}

/** 정수 계수 조합 Σ cᵢ·bᵢ */
export function combine(basis: readonly Vec[], coeffs: readonly number[]): Vec {
  if (basis.length !== coeffs.length) {
    throw new RangeError(`expected ${basis.length} coefficients, got ${coeffs.length}`)
  }
  const dim = basis[0]?.length ?? 0
  const out = new Array<number>(dim).fill(0)
  basis.forEach((b, i) => {
    for (let d = 0; d < dim; d++) out[d] += coeffs[i] * b[d]
  })
  return out
}

export function distance(a: Vec, b: Vec): number {
  let sum = 0
  for (let d = 0; d < a.length; d++) sum += (a[d] - b[d]) ** 2
  return Math.sqrt(sum)
}

export function length(v: Vec): number {
  return distance(v, new Array<number>(v.length).fill(0))
}

/**
 * 계수가 모두 [-range, range] 안인 격자점 중 원점에서 radius 이내인 점들.
 * 화면에 그릴 유한한 조각을 잘라낼 때 쓴다.
 */
export function latticePoints(basis: readonly Vec[], range: number, radius: number): LatticePoint[] {
  const points: LatticePoint[] = []
  const coeffs = new Array<number>(basis.length).fill(-range)

  for (;;) {
    const position = combine(basis, coeffs)
    if (length(position) <= radius) points.push({ coeffs: [...coeffs], position })

    // 계수를 자릿수처럼 하나씩 올린다
    let i = 0
    while (i < coeffs.length && coeffs[i] === range) coeffs[i++] = -range
    if (i === coeffs.length) break
    coeffs[i]++
  }
  return points
}

/** 주어진 점들 가운데 target에 가장 가까운 점(전수 탐색). 장난감 크기 전용. */
export function nearestPoint(points: readonly LatticePoint[], target: Vec): LatticePoint {
  if (points.length === 0) throw new RangeError('no points to search')
  let best = points[0]
  let bestDist = distance(best.position, target)
  for (const p of points) {
    const d = distance(p.position, target)
    if (d < bestDist) {
      best = p
      bestDist = d
    }
  }
  return best
}
