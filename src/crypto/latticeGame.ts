/**
 * 4장 격자 게임. 격자점은 숨기고 기저 화살표로만 걸어가서 목표점에 가장 가까운 격자점을 찾는다.
 * 좋은 기저와 나쁜 기저는 같은 격자를 만든다(행렬식 1인 정수 행렬로 바꾼 기저).
 */
import { combine, distance, latticePoints, nearestPoint, type Vec } from './lattice'
import type { Rng } from './random'

export type Dim = 2 | 3

type GameConfig = {
  good: Vec[]
  bad: Vec[]
  /** 목표점 중심이 될 격자점의 좋은 기저 계수 범위 (차원별 ±값) */
  coeffRange: number[]
  /** 잡음 크기 상한. 가장 짧은 격자 거리의 절반보다 작아서 정답이 하나로 정해진다. */
  noiseRadius: number
}

const GOOD_2D: Vec[] = [
  [3, 1],
  [-1, 3],
]
const GOOD_3D: Vec[] = [
  [1, 0, 0.15],
  [0.2, 1, 0],
  [0, 0.25, 1],
]

export const GAME: Record<Dim, GameConfig> = {
  2: {
    good: GOOD_2D,
    // U = [[1, 1], [2, 3]] (행렬식 1): 길고 거의 평행한 두 화살표
    bad: [combine(GOOD_2D, [1, 1]), combine(GOOD_2D, [2, 3])],
    coeffRange: [3, 2],
    noiseRadius: 1.3,
  },
  3: {
    good: GOOD_3D,
    bad: [GOOD_3D[0], combine(GOOD_3D, [2, 1, 0]), combine(GOOD_3D, [2, 1, 1])],
    coeffRange: [2, 2, 2],
    noiseRadius: 0.4,
  },
}

export type Round = {
  target: Vec
  nearest: Vec
}

export function makeRound(dim: Dim, rng: Rng): Round {
  const { good, coeffRange, noiseRadius } = GAME[dim]
  const center = combine(
    good,
    coeffRange.map((r) => rng.int(-r, r)),
  )

  // 원점이 정답이면 시작하자마자 끝나므로 다시 뽑는다
  if (center.every((x) => x === 0)) return makeRound(dim, rng)

  const direction = center.map(() => rng.next() * 2 - 1)
  const len = Math.hypot(...direction) || 1
  const size = noiseRadius * (0.55 + 0.45 * rng.next())
  const target = center.map((x, i) => x + (direction[i] / len) * size)

  const nearest = nearestPoint(latticePoints(good, 7, Infinity), target).position
  return { target, nearest }
}

/** point = Σ cᵢ·basisᵢ 인 실수 계수 c (가우스 소거법) */
export function coefficientsIn(basis: readonly Vec[], point: Vec): number[] {
  const n = basis.length
  // 열이 기저 벡터인 행렬에 point를 붙인 첨가행렬
  const rows = Array.from({ length: n }, (_, r) => [...basis.map((b) => b[r]), point[r]])
  for (let col = 0; col < n; col++) {
    let pivot = col
    for (let r = col + 1; r < n; r++) if (Math.abs(rows[r][col]) > Math.abs(rows[pivot][col])) pivot = r
    ;[rows[col], rows[pivot]] = [rows[pivot], rows[col]]
    for (let r = 0; r < n; r++) {
      if (r === col) continue
      const factor = rows[r][col] / rows[col][col]
      rows[r] = rows[r].map((x, j) => x - factor * rows[col][j])
    }
  }
  return rows.map((row, r) => row[n] / row[r])
}

/** 같은 점을 정수 계수로 나타낸 값(반올림). 기저가 같은 격자를 만들면 정확히 정수가 된다. */
export function integerCoefficientsIn(basis: readonly Vec[], point: Vec): number[] {
  return coefficientsIn(basis, point).map((c) => Math.round(c))
}

export function isSamePoint(a: Vec, b: Vec): boolean {
  return distance(a, b) < 1e-9
}
