export const ui = {
  siteName: '잡음 속의 열쇠',
  home: {
    headline: '양자 컴퓨터가 와도 버틸 암호는 어떻게 만들까요?',
    intro:
      '수학은 곱셈과 좌표평면이면 충분해요. 여섯 장을 직접 만져 보며 따라가면 20~30분 안에 끝나요.',
    start: '1장부터 시작하기',
    tocHeading: '여섯 장의 순서',
    heroCaption:
      '회색 점은 격자, 빨간 점은 잡음이 섞인 목표점이에요. 가장 가까운 격자점(초록)을 찾는 게 생각보다 어려운 문제랍니다.',
  },
  chapter: {
    progressLabel: '장 진행 상황',
    current: '지금 보는 장',
    done: '앞에서 본 장',
    prev: '이전 장',
    next: '다음 장',
    toc: '목록으로',
    finish: '처음으로 돌아가기',
    chapterNumber: (n: number) => `${n}장`,
    duration: (minutes: string) => `약 ${minutes}`,
    navLabel: '장 이동',
  },
  placeholder: {
    title: '이 장의 실습은 아직 만들고 있어요',
    body: '다음 장으로 넘어가거나 목록에서 다른 장을 골라 보세요.',
  },
  moreInfo: '더 알아보기',
  notFound: {
    title: '찾는 페이지가 없어요',
    body: '주소가 바뀌었을 수 있어요. 목록에서 장을 다시 골라 주세요.',
    back: '목록으로 가기',
  },
} as const
