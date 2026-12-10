/**
 * 일반 컴퓨터로 소인수분해하는 데 걸리는 시간의 대략적인 추정.
 *
 * 가장 빠른 알려진 방법(일반 수체 체, GNFS)의 점근 복잡도
 *   L(n) = exp(1.923 · (ln n)^(1/3) · (ln ln n)^(2/3))
 * 를 실제 기록인 RSA-250(250자리, 약 2700 CPU 코어·년, 2020년)에 맞춰 비율로 늘린다.
 * 상수와 하드웨어 차이를 무시하므로 자릿수에 따른 "증가 추세"만 믿을 수 있다.
 */
const RSA_250 = { digits: 250, coreYears: 2700 }
const SECONDS_PER_YEAR = 365.25 * 24 * 3600

function logL(digits: number): number {
  const lnN = digits * Math.LN10
  return 1.923 * Math.cbrt(lnN) * Math.cbrt(Math.log(lnN)) ** 2
}

/** CPU 코어 하나로 걸리는 시간(초)의 자연로그. 값이 너무 커서 그대로는 표현할 수 없을 때를 위해 로그로 준다. */
export function logSecondsToFactor(digits: number): number {
  return Math.log(RSA_250.coreYears * SECONDS_PER_YEAR) + logL(digits) - logL(RSA_250.digits)
}

export function secondsToFactor(digits: number): number {
  return Math.exp(logSecondsToFactor(digits))
}
