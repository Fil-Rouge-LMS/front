import { useRef, useState, type KeyboardEvent } from 'react'

export type SegmentedSwitchOption<T extends string = string> = {
  value: T
  label: string
  // Number shown in the bubble
  count?: number
}

type SegmentedSwitchProps<T extends string> = {
  // One array item = one button
  options: SegmentedSwitchOption<T>[]
  // Controlled mode: the value comes from the parent
  value?: T
  // Uncontrolled mode: initial value (defaults to the first choice)
  defaultValue?: T
  onChange?: (value: T) => void
  'aria-label'?: string
  className?: string
}

// Pill-shaped group of buttons
export function Segmented_Switch<T extends string>({
  options,
  value,
  defaultValue,
  onChange,
  'aria-label': ariaLabel,
  className = '',
}: SegmentedSwitchProps<T>) {
  const [localValue, setLocalValue] = useState(defaultValue ?? options[0]?.value)
  const selectedValue = value ?? localValue
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([])

  const select = (newValue: T) => {
    if (value === undefined) setLocalValue(newValue)
    onChange?.(newValue)
  }

  // Left / right arrows, Home and End move between choices
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number
    switch (event.key) {
      case 'ArrowRight':
        nextIndex = (index + 1) % options.length
        break
      case 'ArrowLeft':
        nextIndex = (index - 1 + options.length) % options.length
        break
      case 'Home':
        nextIndex = 0
        break
      case 'End':
        nextIndex = options.length - 1
        break
      default:
        return
    }
    event.preventDefault()
    buttonRefs.current[nextIndex]?.focus()
    select(options[nextIndex].value)
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex flex-wrap gap-1 rounded-full border border-line bg-surface p-1 ${className}`}
    >
      {options.map((option, index) => {
        const isSelected = option.value === selectedValue

        return (
          <button
            key={option.value}
            ref={(element) => {
              buttonRefs.current[index] = element
            }}
            type="button"
            role="tab"
            aria-selected={isSelected}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => select(option.value)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={`inline-flex h-control-sm cursor-pointer items-center gap-2 rounded-full px-5 text-body transition-colors outline-none focus-visible:shadow-focus-ring ${
              isSelected
                ? 'bg-brand font-semibold text-on-brand'
                : 'font-medium text-ink-muted hover:text-ink'
            }`}
          >
            {option.label}
            {option.count !== undefined && (
              <span
                className={`inline-flex min-w-6 items-center justify-center rounded-full px-1.5 py-0.5 text-caption font-semibold tabular-nums ${
                  isSelected ? 'bg-surface text-brand' : 'bg-surface-subtle text-ink-muted'
                }`}
              >
                {option.count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
