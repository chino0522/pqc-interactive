import { useState } from 'react'
import { ui } from '../content/ui'

export type QuizItem = {
  question: string
  options: readonly string[]
  /** 정답 보기의 인덱스 */
  answer: number
  explanation: string
}

/** 장 끝의 짧은 확인 문제. 정답/오답은 기호와 글로 함께 알린다. */
export function Quiz({ items }: { items: readonly QuizItem[] }) {
  return (
    <section aria-labelledby="quiz-heading" className="mt-16">
      <h2 id="quiz-heading" className="text-2xl font-bold">
        {ui.quiz.heading}
      </h2>
      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        {items.map((item, i) => (
          <Question key={i} item={item} number={i + 1} />
        ))}
      </div>
    </section>
  )
}

function Question({ item, number }: { item: QuizItem; number: number }) {
  const [picked, setPicked] = useState<number | null>(null)
  const isCorrect = picked === item.answer

  return (
    <fieldset>
      <legend className="font-semibold">
        {number}. {item.question}
      </legend>
      <div className="mt-4 grid gap-2">
        {item.options.map((option, i) => {
          const isPicked = picked === i
          return (
            <button
              key={i}
              type="button"
              aria-pressed={isPicked}
              onClick={() => setPicked(i)}
              className={`flex min-h-11 items-start gap-3 rounded-lg border px-4 py-2.5 text-left transition-colors ${
                isPicked
                  ? isCorrect
                    ? 'border-key bg-key-soft'
                    : 'border-noise border-dashed bg-noise-soft'
                  : 'border-grid hover:border-muted'
              }`}
            >
              <span aria-hidden className="w-4 shrink-0 font-bold">
                {isPicked ? (isCorrect ? '✓' : '✗') : ''}
              </span>
              <span>{option}</span>
            </button>
          )
        })}
      </div>
      <div aria-live="polite" className="mt-3 min-h-6">
        {picked !== null && (
          <p>
            <strong>{isCorrect ? ui.quiz.correct : ui.quiz.wrong}</strong>
            {isCorrect && <span className="text-muted"> {item.explanation}</span>}
          </p>
        )}
      </div>
    </fieldset>
  )
}
