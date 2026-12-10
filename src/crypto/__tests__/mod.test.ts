import { describe, expect, it } from 'vitest'
import { mod } from '../mod'

describe('mod', () => {
  it('leaves values already in range unchanged', () => {
    expect(mod(0, 97)).toBe(0)
    expect(mod(42, 97)).toBe(42)
  })

  it('wraps values at or above q', () => {
    expect(mod(97, 97)).toBe(0)
    expect(mod(200, 97)).toBe(6)
  })

  it('never returns a negative number', () => {
    expect(mod(-1, 97)).toBe(96)
    expect(mod(-97, 97)).toBe(0)
    expect(mod(-195, 97)).toBe(96)
  })

  it('rejects a non-positive or fractional modulus', () => {
    expect(() => mod(5, 0)).toThrow(RangeError)
    expect(() => mod(5, -3)).toThrow(RangeError)
    expect(() => mod(5, 2.5)).toThrow(RangeError)
  })
})
