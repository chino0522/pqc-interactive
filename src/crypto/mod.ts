/**
 * 항상 0 이상 q 미만을 돌려주는 나머지 연산.
 * JS의 `%`는 음수에 대해 음수를 돌려주므로 암호 계산에서는 반드시 이 함수를 쓴다.
 */
export function mod(x: number, q: number): number {
  if (!Number.isInteger(q) || q <= 0) {
    throw new RangeError(`modulus must be a positive integer, got ${q}`)
  }
  return ((x % q) + q) % q
}
