/**
 * 숫자 뒤에 붙는 조사를 읽는 소리에 맞춰 고른다. 예: 8이에요(팔), 4예요(사), 1로(일), 3으로(삼)
 */

// 0~9를 읽은 마지막 글자의 받침: 영 일 이 삼 사 오 육 칠 팔 구
const DIGIT_FINAL = ['ㅇ', 'ㄹ', '', 'ㅁ', '', '', 'ㄱ', 'ㄹ', 'ㄹ', '']
// 끝자리가 0일 때의 자릿수 이름: 십 백 천 만
const PLACE_FINAL = ['ㅂ', 'ㄱ', 'ㄴ', 'ㄴ']

/** 숫자를 한국어로 읽었을 때 마지막 글자의 받침 ('' = 받침 없음) */
function finalConsonant(n: number): string {
  let x = Math.abs(Math.trunc(n))
  if (x === 0) return DIGIT_FINAL[0]
  let zeros = 0
  while (x % 10 === 0) {
    x /= 10
    zeros++
  }
  if (zeros === 0) return DIGIT_FINAL[x % 10]
  return PLACE_FINAL[Math.min(zeros, 4) - 1]
}

const has = (n: number) => finalConsonant(n) !== ''

/** 8이에요 / 4예요 */
export const ieyo = (n: number) => `${n}${has(n) ? '이에요' : '예요'}`
/** 8을 / 4를 */
export const eul = (n: number) => (has(n) ? '을' : '를')
/** 8이 / 4가 */
export const iga = (n: number) => (has(n) ? '이' : '가')
/** 8은 / 4는 */
export const eun = (n: number) => (has(n) ? '은' : '는')
/** 3으로 / 4로 / 1로 (ㄹ 받침은 '로') */
export const euro = (n: number) => {
  const final = finalConsonant(n)
  return final === '' || final === 'ㄹ' ? '로' : '으로'
}
