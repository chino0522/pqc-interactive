import { euro, iga } from './josa'

const SUPERSCRIPTS = '⁰¹²³⁴⁵⁶⁷⁸⁹'
const superscript = (n: number) => String(n).replace(/\d/g, (d) => SUPERSCRIPTS[Number(d)])

const SECONDS = { minute: 60, hour: 3600, day: 86_400, year: 365.25 * 86_400 }
const UNIVERSE_AGE_YEARS = 1.38e10

/** 걸리는 시간(초)의 자연로그를 사람이 읽을 수 있는 말로. 아주 큰 값도 넘치지 않게 로그로 받는다. */
export function durationText(logSeconds: number): string {
  if (logSeconds < 0) return '1초 미만'
  const seconds = Math.exp(Math.min(logSeconds, 700))
  if (seconds < SECONDS.minute) return `약 ${Math.round(seconds)}초`
  if (seconds < SECONDS.hour) return `약 ${Math.round(seconds / SECONDS.minute)}분`
  if (seconds < SECONDS.day) return `약 ${Math.round(seconds / SECONDS.hour)}시간`
  if (seconds < SECONDS.year) return `약 ${Math.round(seconds / SECONDS.day)}일`

  const years = seconds / SECONDS.year
  if (years < 1e4) return `약 ${Math.round(years).toLocaleString('ko-KR')}년`
  if (years < 1e8) return `약 ${Math.round(years / 1e4).toLocaleString('ko-KR')}만 년`
  if (years < UNIVERSE_AGE_YEARS) return `약 ${Math.round(years / 1e8).toLocaleString('ko-KR')}억 년`

  const ratio = years / UNIVERSE_AGE_YEARS
  if (ratio < 1e4) return `우주 나이(약 138억 년)의 약 ${Math.round(ratio).toLocaleString('ko-KR')}배`
  if (ratio < 1e8) return `우주 나이(약 138억 년)의 약 ${Math.round(ratio / 1e4).toLocaleString('ko-KR')}만 배`
  const exponent = Math.round((logSeconds - Math.log(SECONDS.year * UNIVERSE_AGE_YEARS)) / Math.LN10)
  return `우주 나이(약 138억 년)의 약 10${superscript(exponent)}배`
}

export const chapter02 = {
  intro:
    '지금 인터넷에서 쓰는 공개 열쇠 암호(RSA)는 단순한 사실 하나에 기대요. 곱하기는 쉽고, 거꾸로 나누기는 어렵다는 것이죠.',

  multiply: {
    heading: '두 소수 곱하기',
    body: '소수는 1과 자기 자신으로만 나누어떨어지는 수예요. 소수 두 개를 골라 보세요. 곱은 바로 나와요.',
    gridLabel: '소수 고르기',
    pickFirst: '첫 번째 소수를 고르세요.',
    pickSecond: '두 번째 소수를 고르세요.',
    pickAgain: '다른 소수를 누르면 바꿀 수 있어요.',
    primeAria: (p: number, picked: boolean) => `소수 ${p}${picked ? ' (고름)' : ''}`,
    instant: '컴퓨터에게는 눈 깜짝할 새도 안 걸리는 일이에요.',
  },

  factor: {
    heading: '거꾸로, 곱만 보고 두 소수 찾기',
    body: '이번엔 반대예요. 아래 수는 소수 두 개의 곱이에요. 어떤 소수일까요? 나누어 볼 수를 넣어 보세요.',
    digitsLabel: '자릿수',
    guessLabel: '나누어 볼 수',
    check: '나눠 보기',
    newNumber: '새 수',
    divisible: (n: number, d: number, q: number) => `나누어떨어져요! ${n} = ${d} × ${q}`,
    remainder: (d: number, r: number) => `${d}${euro(d)} 나누면 ${r}${iga(r)} 남아요.`,
    trivial: '1과 자기 자신 말고 다른 수를 넣어 보세요.',
    computer: '컴퓨터에게 맡기기',
    computerResult: (divisions: number, p: number, q: number, ms: string) =>
      `2부터 차례로 ${divisions.toLocaleString('ko-KR')}번 나눠서 찾았어요: ${p} × ${q} (${ms}ms)`,
    hint: '자릿수를 올리면 컴퓨터도 나눠 봐야 하는 횟수가 빠르게 늘어나요.',
  },

  scale: {
    heading: '자릿수가 커지면?',
    body:
      '자릿수가 늘면 찾는 데 걸리는 시간이 폭발적으로 늘어요. 지금 알려진 가장 빠른 방법으로 일반 컴퓨터 한 대(CPU 코어 하나)가 걸리는 시간을 어림해 봤어요.',
    digitsLabel: '자릿수',
    digitsValue: (d: number) => `${d}자리 수`,
    estimateLabel: '예상 소요 시간',
    presets: [
      { digits: 50, label: '50자리' },
      { digits: 250, label: 'RSA-250 (2020년에 분해됨)' },
      { digits: 617, label: 'RSA-2048 (지금 널리 쓰는 크기)' },
    ],
    approx:
      '근사치예요. 실제 기록(RSA-250, 2020년, 약 2700 CPU 코어·년)에 맞춰 늘린 값이라, 하드웨어와 방법에 따라 크게 달라질 수 있어요. 자릿수에 따라 얼마나 가파르게 늘어나는지만 봐 주세요.',
  },

  rsa: {
    heading: '이게 RSA 열쇠가 돼요',
    body:
      '1번에서 고른 두 소수로 장난감 RSA 열쇠를 만들어요. n과 e는 모두에게 공개하고, p와 q로 만든 d는 비밀로 지켜요. n을 소인수분해하면 d도 바로 계산되니까, 나누기가 어렵다는 게 곧 이 암호의 안전함이에요.',
    needPrimes: '1번에서 소수 두 개를 먼저 골라 주세요.',
    tooSmall: 'n이 너무 작아요. 1번에서 더 큰 소수를 골라 보세요.',
    messageLabel: '보낼 숫자 m',
    messageHint: (n: number) => `0부터 ${n - 1}까지 넣을 수 있어요.`,
    publicLabel: '공개 열쇠 (n, e)',
    secretLabel: '비밀 열쇠 d',
    cipherLabel: '암호문 c = mᵉ mod n',
    decryptedLabel: '되찾은 숫자 cᵈ mod n',
    toyWarning: '교육용 장난감 파라미터예요. 실제 RSA는 600자리가 넘는 n과 패딩 같은 장치를 함께 써요.',
  },

  moreInfo: {
    title: '더 알아보기: 소요 시간은 어떻게 계산했나요?',
    paragraphs: [
      '2부터 차례로 나눠 보는 방법은 자릿수가 2배가 되면 시간이 제곱으로 늘어요. 실제로는 훨씬 영리한 방법(일반 수체 체, GNFS)을 쓰지만, 그래도 자릿수가 늘면 시간이 가파르게 늘어나요.',
      '여기 나온 시간은 GNFS의 계산량 공식을 RSA-250 기록에 맞춰 늘린 어림값이에요. 컴퓨터를 수천 대 모으면 그만큼 빨라지지만, 617자리에서는 그래도 감당할 수 없는 시간이에요.',
    ],
  },

  quiz: [
    {
      question: 'RSA가 안전하다고 믿는 이유는 무엇일까요?',
      options: ['큰 수의 두 소인수를 찾기가 아주 어려워서요.', '곱셈 결과를 아무도 볼 수 없어서요.', '소수가 무한히 많아서요.'],
      answer: 0,
      explanation: 'n은 누구나 볼 수 있어요. 하지만 n을 p와 q로 쪼개는 일이 너무 오래 걸려서 비밀 열쇠 d를 만들 수 없어요.',
    },
    {
      question: '쪼개야 할 수의 자릿수가 두 배가 되면 걸리는 시간은?',
      options: ['딱 두 배가 돼요.', '두 배보다 훨씬 더 많이 늘어요.', '변하지 않아요.'],
      answer: 1,
      explanation: '자릿수 슬라이더를 움직여 보면, 몇십 자리만 늘어도 시간이 몇 자릿수씩 늘어나요.',
    },
  ],
} as const
