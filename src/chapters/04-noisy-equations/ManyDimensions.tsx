import { chapter04 } from '../../content/chapter04'

/** 그릴 수 없는 차원. 그림 대신 숫자 하나로 크기를 느끼게 한다. */
export function ManyDimensions() {
  return (
    <div className="flex h-full flex-col justify-center rounded-xl border border-grid bg-paper-raised px-8 py-10 lg:px-14">
      <p className="font-mono text-5xl font-semibold tracking-tight lg:text-7xl">
        3<sup>768</sup> ≈ 10<sup>366</sup>
      </p>
      <div className="mt-8 max-w-prose space-y-3 text-lg">
        {chapter04.manyDims.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>
  )
}
