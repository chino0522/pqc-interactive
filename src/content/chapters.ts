export type ChapterMeta = {
  /** 1부터 시작하는 장 번호. 순서가 곧 학습 순서다. */
  number: number
  slug: string
  title: string
  /** 목록과 장 머리에 쓰는 한두 문장 소개 */
  summary: string
  minutes: string
}

export const chapters: readonly ChapterMeta[] = [
  {
    number: 1,
    slug: 'lock-and-key',
    title: '자물쇠와 열쇠',
    summary: '누구나 넣을 수 있지만 주인만 여는 우체통으로 공개 열쇠(공개키)가 뭔지 알아봐요.',
    minutes: '3분',
  },
  {
    number: 2,
    slug: 'multiply-and-divide',
    title: '곱하기는 쉽고 나누기는 어렵다',
    summary: '두 소수를 곱하긴 쉬워도 곱을 다시 쪼개긴 어려워요. 지금 쓰는 암호(RSA)는 이 차이에 기대고 있어요.',
    minutes: '4분',
  },
  {
    number: 3,
    slug: 'quantum-threat',
    title: '양자 컴퓨터는 왜 위협인가',
    summary: '숫자 속에 숨은 반복 패턴(주기)을 찾아봐요. 양자 컴퓨터는 이 일을 특히 잘해요.',
    minutes: '5분',
  },
  {
    number: 4,
    slug: 'noisy-equations',
    title: '잡음 섞인 방정식',
    summary: '방정식에 작은 잡음을 섞으면 갑자기 풀기 어려워져요. 격자 위에서 가장 가까운 점을 찾아봐요.',
    minutes: '5분',
  },
  {
    number: 5,
    slug: 'mini-lattice-crypto',
    title: '직접 해 보는 미니 격자 암호',
    summary: '장난감 격자 암호로 1비트를 숨기고 다시 꺼내 봐요. 잡음이 너무 크면 무슨 일이 생기는지도 확인해요.',
    minutes: '5분',
  },
  {
    number: 6,
    slug: 'limits',
    title: '그래서 완벽한가?',
    summary: '새 암호도 절대 깨지지 않는다는 증명은 없어요. 그 대신 지금 어떻게 대비하는지 알아봐요.',
    minutes: '4분',
  },
]

export function findChapter(slug: string | undefined): ChapterMeta | undefined {
  return chapters.find((c) => c.slug === slug)
}

export function chapterPath(chapter: ChapterMeta): string {
  return `/chapters/${chapter.slug}`
}
