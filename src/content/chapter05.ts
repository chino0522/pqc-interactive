import { eul, euro, iga } from './josa'

export const chapter05 = {
  intro:
    '4장의 잡음 섞인 방정식으로 진짜 암호를 만들어 봐요. 숫자가 작은 장난감이지만, 실제 표준 격자 암호도 뼈대는 똑같아요.',
  toyWarning: '교육용 장난감 파라미터예요. 실제로는 안전하지 않아요.',

  key: {
    heading: '열쇠 만들기',
    body:
      '비밀 열쇠 s는 숫자 4개예요. 공개 열쇠는 랜덤 표 A와, 각 줄에 s를 곱한 값에 작은 잡음 e를 더한 b예요. b = A·s + e (mod 97)',
    secretLabel: '비밀 열쇠 s',
    secretHint: '숫자를 직접 바꿔 봐도 돼요(0~96).',
    secretInputLabel: (i: number) => `비밀 열쇠 ${i + 1}번째 숫자`,
    noiseLabel: '잡음 크기',
    noiseValue: (bound: number) => (bound === 0 ? '잡음 없음' : `각 잡음은 −${bound}~+${bound} 사이`),
    newKey: '새 열쇠 만들기',
  },

  table: {
    caption: '공개 열쇠 (A, b)와 숨은 잡음 e',
    pick: '더하기',
    rowHeader: '행',
    row: (i: number) => `${i + 1}행`,
    pickLabel: (i: number) => `${i + 1}행을 암호문에 더하기`,
    noiseHeader: '잡음 e',
    noiseNote: '잡음 e는 원래 아무도 몰라요. 이해를 돕기 위해 보여 드려요.',
  },

  encrypt: {
    heading: '1비트 숨기기',
    body:
      '공개 열쇠의 줄 몇 개를 골라 더해요. 숨길 비트가 1이면 v에 97의 절반(48)을 더 얹어요. 위 표에서 더할 줄을 직접 골라 볼 수 있어요.',
    bitLabel: '숨길 비트',
    reshuffle: '줄 다시 고르기',
    uLabel: 'u = 고른 줄의 A 합',
    vLabel: 'v = 고른 줄의 b 합 + 비트 × 48',
    emptySubset: '줄을 하나 이상 골라 주세요.',
  },

  decrypt: {
    heading: '꺼내기',
    body:
      '비밀 열쇠를 가진 사람만 ⟨u, s⟩를 빼서 d를 구할 수 있어요. 그러면 고른 줄들의 잡음 합만 남아요. d가 0 근처면 0, 48 근처면 1로 읽어요.',
    innerLabel: '⟨u, s⟩',
    dLabel: 'd = v − ⟨u, s⟩',
    noiseSumLabel: '숨어 있던 잡음 합',
    dialLabel: (d: number, bit: number) =>
      `원형 다이얼. 0이 위, 48이 아래예요. d는 ${d}로 ${bit === 0 ? '위쪽(0)' : '아래쪽(1)'} 절반에 있어요.`,
    zoneZero: '0으로 읽는 곳',
    zoneOne: '1로 읽는 곳',
    legendClean: '잡음이 없을 때 자리',
    legendActual: '실제 d',
    success: (bit: number) => `맞았어요. 숨긴 비트 ${bit}${eul(bit)} 그대로 꺼냈어요.`,
    failure: (hidden: number, read: number, sum: number) =>
      `틀렸어요. 숨긴 비트는 ${hidden}인데 ${read}${euro(read)} 읽혔어요. 잡음 합 ${sum > 0 ? '+' : ''}${sum}${iga(sum)} d를 경계 너머로 밀어냈어요.`,
  },

  experiment: {
    heading: '잡음을 키우면?',
    body:
      '잡음이 크면 공격자가 풀기 어려워지지만, 주인도 가끔 잘못 읽어요. 지금 잡음 크기로 열쇠와 비트를 1000번 새로 뽑아 시험해 봐요.',
    run: '1000번 시험하기',
    result: (failures: number, bound: number) =>
      failures === 0
        ? `잡음 ±${bound}: 1000번 모두 맞았어요.`
        : `잡음 ±${bound}: 1000번 중 ${failures}번 틀렸어요.`,
    hint: '잡음을 6 이상으로 올린 뒤 다시 시험해 보세요.',
  },

  moreInfo: {
    title: '더 알아보기: 왜 d에 잡음만 남을까요?',
    paragraphs: [
      'b의 각 줄은 Aᵢ·s + eᵢ예요. 고른 줄을 더하면 v = (Σ Aᵢ)·s + Σ eᵢ + 비트×48 = ⟨u, s⟩ + Σ eᵢ + 비트×48이 돼요.',
      '그래서 d = v − ⟨u, s⟩ = 비트×48 + Σ eᵢ (mod 97)예요. 잡음 합이 97의 4분의 1(약 24)보다 작으면 d는 늘 올바른 절반에 머물러요.',
      '잡음이 0이면 b = A·s라서, 공격자도 연립방정식을 풀어 s를 바로 구할 수 있어요. 잡음은 주인에게는 작은 오차지만, 공격자에게는 방정식을 무너뜨리는 벽이에요.',
      '실제 표준인 ML-KEM은 같은 원리에 훨씬 큰 숫자를 써요. 모듈러스 q = 3329, 다항식 차수 256을 쓰고, 한 번에 1비트가 아니라 256비트를 숨겨요.',
    ],
    limitTitle: '이 장난감의 한계',
    limit:
      '숫자 4개짜리 비밀 열쇠는 97⁴ ≈ 8850만 가지뿐이라 컴퓨터가 몇 초 만에 모두 대입해 볼 수 있어요. 안전함은 차원이 수백 이상일 때 생겨요.',
  },

  quiz: [
    {
      question: '잡음 크기를 아주 크게(예: ±24) 하면 어떤 일이 생길까요?',
      options: [
        '더 안전해지고, 복호화도 항상 맞아요.',
        '공격자가 풀기는 어려워지지만, 주인도 가끔 잘못 읽어요.',
        '아무 변화도 없어요.',
      ],
      answer: 1,
      explanation: '잡음 합이 약 24를 넘으면 d가 경계 너머로 밀려나서 복호화가 틀려요. 실제 암호는 이 둘의 균형을 맞춰 파라미터를 정해요.',
    },
    {
      question: '잡음을 0으로 하면 왜 위험할까요?',
      options: [
        'b = A·s라서 연립방정식으로 비밀 열쇠를 바로 풀 수 있어서요.',
        '복호화가 항상 틀려서요.',
        '암호문이 너무 길어져서요.',
      ],
      answer: 0,
      explanation: '4장에서 본 것처럼 잡음 없는 연립방정식은 "풀기" 한 번에 풀려요. 잡음이 있어야 어려운 문제가 돼요.',
    },
  ],
} as const
