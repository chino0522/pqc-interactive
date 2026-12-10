/** 부호를 항상 붙인 정수. 음수에는 하이픈 대신 진짜 빼기 기호(−)를 쓴다. */
export function formatSigned(x: number): string {
  return x > 0 ? `+${x}` : x < 0 ? `−${-x}` : '0'
}
