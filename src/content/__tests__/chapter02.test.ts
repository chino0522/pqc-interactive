import { describe, expect, it } from 'vitest'
import { logSecondsToFactor } from '../../crypto/factoringCost'
import { durationText } from '../chapter02'

const YEAR = 365.25 * 86_400

describe('durationText', () => {
  it('names small durations in everyday units', () => {
    expect(durationText(Math.log(0.5))).toBe('1초 미만')
    expect(durationText(Math.log(42))).toBe('약 42초')
    expect(durationText(Math.log(3 * 3600))).toBe('약 3시간')
    expect(durationText(Math.log(2700 * YEAR))).toBe('약 2,700년')
  })

  it('compares huge durations with the age of the universe', () => {
    expect(durationText(Math.log(5 * 1.38e10 * YEAR))).toBe('우주 나이(약 138억 년)의 약 5배')
    expect(durationText(Math.log(1e30 * 1.38e10 * YEAR))).toBe('우주 나이(약 138억 년)의 약 10³⁰배')
  })

  it('describes RSA-2048 as far beyond the age of the universe', () => {
    expect(durationText(logSecondsToFactor(617))).toMatch(/^우주 나이/)
  })
})
