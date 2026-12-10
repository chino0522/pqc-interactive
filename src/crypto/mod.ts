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

/** x·y ≡ 1 (mod q)인 y. q가 소수가 아니어도 gcd(x, q) = 1이면 된다. 없으면 RangeError. */
export function modInverse(x: number, q: number): number {
  // 확장 유클리드 호제법
  let [oldR, r] = [mod(x, q), q]
  let [oldS, s] = [1, 0]
  while (r !== 0) {
    const quotient = Math.floor(oldR / r)
    ;[oldR, r] = [r, oldR - quotient * r]
    ;[oldS, s] = [s, oldS - quotient * s]
  }
  if (oldR !== 1) throw new RangeError(`${x} has no inverse mod ${q}`)
  return mod(oldS, q)
}

export function gcd(a: number, b: number): number {
  let [x, y] = [Math.abs(a), Math.abs(b)]
  while (y !== 0) [x, y] = [y, x % y]
  return x
}

/** base^exponent (mod m). 중간값이 커지므로 BigInt로 계산한다. */
export function modPow(base: number, exponent: number, m: number): number {
  let result = 1n
  let b = BigInt(mod(base, m))
  let e = BigInt(exponent)
  const big = BigInt(m)
  while (e > 0n) {
    if (e & 1n) result = (result * b) % big
    b = (b * b) % big
    e >>= 1n
  }
  return Number(result)
}
