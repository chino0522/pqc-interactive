export const ui = {
  siteName: '잡음 속의 열쇠',
  home: {
    headline: '양자 컴퓨터가 와도 버틸 암호는 어떻게 만들까요?',
    intro:
      '수학은 곱셈과 좌표평면이면 충분해요. 여섯 장을 직접 만져 보며 따라가면 20~30분 안에 끝나요.',
    start: '1장부터 시작하기',
    tocHeading: '여섯 장의 순서',
    heroCaption:
      '옅은 회색 점은 격자, 고리를 두른 회색 점은 잡음이 섞인 목표점이에요. 가장 가까운 격자점(검은 점)을 찾는 게 생각보다 어려운 문제랍니다.',
    scene: {
      label:
        '3차원 격자 장면. 옅은 회색 점들이 규칙적으로 늘어서 있고, 고리를 두른 목표점 바로 옆에 가장 가까운 검은 격자점이 점선으로 이어져 있어요. 원점에서 뻗은 화살표 세 개가 기저예요.',
      dragHint: '드래그해서 돌려 보세요',
      basisLabel: '기저 고르기',
      basis: {
        good: {
          button: '좋은 기저',
          explain:
            '짧고 거의 수직인 화살표 세 개예요. 이 화살표로 걸어가면 목표점 근처의 격자점을 금방 찾을 수 있어요.',
        },
        bad: {
          button: '나쁜 기저',
          explain:
            '점들은 하나도 안 움직였어요. 같은 격자를 길고 비스듬한 화살표로 표현했을 뿐인데, 이것만 알면 가장 가까운 점을 찾기가 훨씬 어려워져요.',
        },
      },
      caption:
        '옅은 회색 점은 격자, 고리를 두른 회색 점은 잡음이 섞인 목표점, 검은 점은 목표점에서 가장 가까운 격자점이에요.',
    },
    tocIntro: '한 장에 3~5분이에요. 순서대로 보면 가장 이해하기 쉬워요.',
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
  resetView: '처음 각도로',
  quiz: {
    heading: '확인 문제',
    correct: '정답이에요.',
    wrong: '다시 골라 보세요.',
  },
  sourcesHeading: '출처',
  notFound: {
    title: '찾는 페이지가 없어요',
    body: '주소가 바뀌었을 수 있어요. 목록에서 장을 다시 골라 주세요.',
    back: '목록으로 가기',
  },
} as const
