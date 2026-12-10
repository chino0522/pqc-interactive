export const chapter06 = {
  intro:
    '격자 암호는 양자 컴퓨터에도 버틸 거라고 기대돼요. 그런데 "절대 안 깨진다"는 증명은 없어요. 그럼 무엇을 믿고, 어떻게 대비하고 있을까요?',

  proof: {
    heading: '증명 대신 무엇을 믿나요?',
    points: [
      {
        title: '오랜 공격에도 버텼다는 경험',
        body: '전 세계 연구자들이 수십 년 동안 격자 문제를 빨리 푸는 방법을 찾았지만, 일반 컴퓨터로도 양자 컴퓨터로도 아직 찾지 못했어요.',
      },
      {
        title: '어려운 문제로 바꿔 놓는 증명(환원)',
        body: '레게브(2005)는 "LWE를 풀 수 있으면 가장 어려운 격자 문제도 풀 수 있다"는 걸 보였어요. LWE가 쉬워지려면 오래 버텨 온 격자 문제까지 한꺼번에 쉬워져야 한다는 뜻이에요.',
      },
    ],
    caveat: '그래도 이건 "깨진 적 없다"이지 "깨질 수 없다"가 아니에요.',
  },

  failures: {
    heading: '실제로 깨진 후보들',
    body: '표준 선정 막바지까지 갔던 후보도 일반 컴퓨터 한 대에 깨졌어요. 양자 컴퓨터가 필요하지도 않았어요.',
    items: [
      {
        name: 'Rainbow',
        kind: '전자서명 후보',
        when: '2022년 2월',
        body: '보통 노트북으로 주말 동안(약 53시간) 비밀 열쇠를 찾아냈어요.',
        source: { label: 'Beullens, Breaking Rainbow Takes a Weekend on a Laptop', url: 'https://eprint.iacr.org/2022/214' },
      },
      {
        name: 'SIKE',
        kind: '열쇠 교환 후보',
        when: '2022년 7월',
        body: '오래된 서버 CPU 코어 하나로 약 1시간 만에 비밀 열쇠를 찾아냈어요.',
        source: { label: 'Castryck & Decru, An efficient key recovery attack on SIDH', url: 'https://eprint.iacr.org/2022/975' },
      },
    ],
  },

  hybrid: {
    heading: '하이브리드: 자물쇠 두 개 걸기',
    body:
      '그래서 지금은 기존 암호(X25519)와 새 격자 암호(ML-KEM)를 함께 써요. 둘 다 깨야 열리니까, 어느 한쪽만 무너져도 안전해요. 아래 상황을 켜고 꺼 보세요.',
    eventsLabel: '일어날 수 있는 일',
    events: {
      quantum: '충분히 큰 양자 컴퓨터가 나타났다',
      lattice: '격자 암호를 깨는 새 방법이 발견됐다 (가정)',
    },
    rows: {
      classic: { name: 'X25519만', detail: '지금까지 쓰던 타원곡선 방식' },
      pq: { name: 'ML-KEM만', detail: '새 격자 암호' },
      hybrid: { name: 'X25519 + ML-KEM', detail: '하이브리드' },
    },
    safe: '안전',
    broken: '뚫림',
    bothBroken: '둘 다 일어나면 하이브리드도 뚫려요. 그래서 다른 수학을 쓰는 예비 표준(HQC)도 준비하고 있어요.',
  },

  agility: {
    heading: '언제든 바꿀 수 있게: 크립토 애자일리티',
    body:
      '암호를 프로그램 깊숙이 박아 두면, 문제가 생겼을 때 바꾸는 데 몇 년이 걸려요. 처음부터 암호를 부품처럼 갈아 끼울 수 있게 만드는 걸 크립토 애자일리티(암호 민첩성)라고 해요. SIKE처럼 갑자기 깨지는 일이 생겨도 빨리 대응할 수 있어요.',
  },

  standards: {
    heading: '이름만은 알아 두세요: 표준 암호들',
    columns: { name: '이름', job: '하는 일', math: '바탕 수학', status: '상태' },
    rows: [
      { name: 'ML-KEM', job: '열쇠 교환', math: '격자', status: 'FIPS 203 (2024)' },
      { name: 'ML-DSA', job: '전자서명', math: '격자', status: 'FIPS 204 (2024)' },
      { name: 'SLH-DSA', job: '전자서명', math: '해시 함수', status: 'FIPS 205 (2024)' },
      { name: 'FN-DSA', job: '전자서명', math: '격자', status: 'FIPS 206 준비 중' },
      { name: 'HQC', job: '열쇠 교환 (예비)', math: '오류 정정 부호', status: '2025년 선정, 2027년 확정 예정' },
    ],
    note: '5장에서 만든 장난감 암호가 ML-KEM의 아주 작은 친척이에요.',
  },

  news: {
    heading: '최근 소식',
    checked: (date: string) => `마지막 확인: ${date}. 빠르게 바뀌는 분야라 출처를 함께 확인해 주세요.`,
  },

  finish: {
    heading: '여기까지 왔어요',
    body:
      '곱하기는 쉽고 나누기는 어렵다는 사실 위에 서 있던 암호가, 주기를 찾는 양자 컴퓨터 앞에서 흔들려요. 그래서 이제는 잡음 섞인 격자라는 새 어려움 위에 암호를 다시 짓고 있어요. 완벽하지는 않지만, 여러 겹으로 대비하면서요.',
    again: '처음으로 돌아가기',
  },

  quiz: [
    {
      question: '격자 암호가 안전하다는 건 어떤 뜻일까요?',
      options: [
        '수학적으로 절대 깨질 수 없다고 증명됐어요.',
        '오랫동안 아무도 효율적으로 풀지 못했고, 어려운 격자 문제와 연결돼 있어요.',
        '양자 컴퓨터로만 깰 수 있어요.',
      ],
      answer: 1,
      explanation: '증명이 아니라 오랜 공격의 경험과 환원 증명이 근거예요. 그래서 하이브리드와 예비 표준으로 함께 대비해요.',
    },
    {
      question: '하이브리드(X25519 + ML-KEM)는 언제 뚫릴까요?',
      options: ['둘 중 하나만 깨져도요.', '둘 다 깨져야만요.', '절대 뚫리지 않아요.'],
      answer: 1,
      explanation: '자물쇠 두 개를 모두 열어야 하니까, 하나가 깨져도 다른 하나가 지켜 줘요.',
    },
  ],
} as const
