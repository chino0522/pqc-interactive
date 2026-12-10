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
  shor1994: {
    id: 'shor1994',
    title: 'P. W. Shor, Algorithms for quantum computation: discrete logarithms and factoring (FOCS 1994)',
    url: 'https://doi.org/10.1109/SFCS.1994.365700',
    checked: '2026-12-09',
  },
  grover1996: {
    id: 'grover1996',
    title: 'L. K. Grover, A fast quantum mechanical algorithm for database search (STOC 1996)',
    url: 'https://doi.org/10.1145/237814.237866',
    checked: '2026-12-09',
  },
  rsaNumbers: {
    id: 'rsaNumbers',
    title: 'RSA numbers (Wikipedia): RSA-250은 250자리, 2020년 2월 약 2700 CPU 코어·년으로 분해. RSA-2048은 617자리',
    url: 'https://en.wikipedia.org/wiki/RSA_numbers',
    checked: '2026-12-09',
  },
} satisfies Record<string, Source>
