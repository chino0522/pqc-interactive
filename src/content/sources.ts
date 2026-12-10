/** 본문에 나오는 수치·표준 번호의 출처. 배포 전에 다시 확인한다. */
export type Source = {
  id: string
  title: string
  url: string
  /** 마지막으로 내용을 확인한 날짜 */
  checked: string
}

export const sources = {
  fips203: {
    id: 'fips203',
    title: 'NIST FIPS 203, Module-Lattice-Based Key-Encapsulation Mechanism Standard (2024)',
    url: 'https://csrc.nist.gov/pubs/fips/203/final',
    checked: '2026-12-09',
  },
  regev2005: {
    id: 'regev2005',
    title: 'O. Regev, On Lattices, Learning with Errors, Random Linear Codes, and Cryptography (STOC 2005)',
    url: 'https://doi.org/10.1145/1060590.1060603',
    checked: '2026-12-09',
  },
} satisfies Record<string, Source>
