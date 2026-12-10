/**
 * 최신 소식. 날짜가 지나면 틀릴 수 있는 내용은 이 파일에만 둔다.
 * ⚠️ 배포 전에 각 출처를 다시 확인하고 lastChecked를 고친다.
 */
export const newsLastChecked = '2026-12-09'

export type NewsItem = {
  date: string
  title: string
  body: string
  source: { label: string; url: string }
}

export const news: NewsItem[] = [
  {
    date: '2026-12-02',
    title: '미국 정부: "AI가 일부 암호에 영향을 주는 발견을 했지만, 당장의 광범위한 위협은 아니다"',
    body:
      '미국 국가사이버국장실(ONCD)·국가안보국(NSA)·사이버보안청(CISA)이 공동 성명을 냈어요. 미국 AI 기업들이 "지금 쓰이는 일부 암호의 안전성에 영향을 주는 발견"을 알려 왔지만, 당장 광범위한 위협은 아니라고 판단했대요. 어떤 암호인지는 공개하지 않았고, 양자내성암호로의 전환을 서두르라고 권고했어요.',
    source: {
      label: 'Cybersecurity Dive (2026-12-03)',
      url: 'https://www.cybersecuritydive.com/news/ai-encryption-quantum-nsa-cisa-oncd-cryptography-warnings/876273/',
    },
  },
  {
    date: '2026-10-27',
    title: 'NIST, 양자내성암호 전환 지침(IR 8547) 최종본 발표',
    body:
      'RSA와 타원곡선 암호처럼 양자 컴퓨터에 취약한 공개 열쇠 암호를 양자내성 표준으로 옮기는 방향을 정리한 문서예요. 해설 기사들에 따르면 이런 알고리즘은 2030년 이후 "사용 비권장", 2035년 이후 "사용 금지"가 돼요.',
    source: { label: 'NIST IR 8547', url: 'https://csrc.nist.gov/pubs/ir/8547/final' },
  },
  {
    date: '2025-03-11',
    title: 'NIST, 다섯 번째 표준 후보로 HQC 선정',
    body:
      'ML-KEM이 혹시 깨질 때를 대비한 예비 암호예요. 격자가 아니라 오류 정정 부호라는 다른 수학을 써요. NIST는 2027년에 표준을 확정할 계획이라고 밝혔어요.',
    source: {
      label: 'NIST 발표',
      url: 'https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption',
    },
  },
  {
    date: '2024-11',
    title: '크롬, 하이브리드 열쇠 교환 X25519MLKEM768을 기본으로 사용',
    body:
      '크롬 131부터 웹사이트에 접속할 때 기존 방식(X25519)과 ML-KEM을 함께 쓰는 하이브리드 열쇠 교환이 기본이 됐어요.',
    source: {
      label: 'Cloudflare 문서',
      url: 'https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-support/',
    },
  },
  {
    date: '2024-08-13',
    title: 'NIST, 첫 양자내성암호 표준 3종 발표',
    body: 'ML-KEM(FIPS 203), ML-DSA(FIPS 204), SLH-DSA(FIPS 205)가 정식 표준이 됐어요.',
    source: { label: 'NIST FIPS 203', url: 'https://csrc.nist.gov/pubs/fips/203/final' },
  },
]
