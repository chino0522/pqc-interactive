import { describe, expect, it } from 'vitest'
import { eul, eun, euro, iga, ieyo } from '../josa'

describe('josa', () => {
  it('follows how the last digit is read', () => {
    expect([ieyo(8), ieyo(4), ieyo(1), ieyo(2), ieyo(0)]).toEqual(['8이에요', '4예요', '1이에요', '2예요', '0이에요'])
    expect([eul(3), eul(5)]).toEqual(['을', '를'])
    expect([iga(6), iga(9)]).toEqual(['이', '가'])
    expect([eun(7), eun(2)]).toEqual(['은', '는'])
  })

  it('uses 로 after a vowel or ㄹ and 으로 after other finals', () => {
    expect([euro(1), euro(7), euro(8), euro(2), euro(3), euro(6)]).toEqual(['로', '로', '로', '로', '으로', '으로'])
  })

  it('reads round numbers by their place name', () => {
    expect([ieyo(10), ieyo(100), ieyo(1000), ieyo(20000)]).toEqual(['10이에요', '100이에요', '1000이에요', '20000이에요'])
    expect([euro(10), euro(100), euro(1000)]).toEqual(['으로', '으로', '으로'])
  })

  it('ignores the sign', () => {
    expect(iga(-4)).toBe('가')
  })
})
