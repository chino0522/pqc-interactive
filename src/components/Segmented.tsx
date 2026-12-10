type Option<T> = { value: T; label: string }

/** 둘 이상 중 하나를 고르는 버튼 묶음. 고른 버튼은 aria-pressed로 알린다. */
export function Segmented<T extends string | number>({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: readonly Option<T>[]
  value: T
  onChange: (value: T) => void
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-lg border border-grid bg-paper-raised p-1">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          className="min-h-11 min-w-11 rounded-md px-4 font-semibold transition-colors aria-pressed:bg-ink aria-pressed:text-paper not-aria-pressed:text-muted not-aria-pressed:hover:text-ink"
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
