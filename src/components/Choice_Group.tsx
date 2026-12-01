import { useId, useState } from 'react'

export type ChoiceOption<T extends string = string> = {
  value: T
  label: string
}

type ChoiceGroupProps<T extends string> = {
  // List of choices: adding an item to the array adds a button
  options: ChoiceOption<T>[]
  // Controlled mode: the value comes from the parent
  value?: T
  // Uncontrolled mode: initial value, then the component manages its own state
  defaultValue?: T
  onChange?: (value: T) => void
  // Group name read by screen readers
  'aria-label'?: string
  // Name submitted with the form (optional)
  name?: string
  className?: string
}

const BASE_CLASSES =
  'flex h-control-lg cursor-pointer items-center justify-center rounded-lg border px-4 text-center text-body-strong transition-colors has-[:focus-visible]:shadow-focus-ring'

const SELECTED_CLASSES = 'border-brand bg-brand-soft font-semibold text-brand'
const UNSELECTED_CLASSES = 'border-line-strong bg-surface text-ink hover:bg-surface-hover'

// Single choice among several equal-width buttons, on one row
export function Choice_Group<T extends string>({
  options,
  value,
  defaultValue,
  onChange,
  'aria-label': ariaLabel,
  name,
  className = '',
}: ChoiceGroupProps<T>) {
  const generatedName = useId()
  const [localValue, setLocalValue] = useState(defaultValue)
  const selectedValue = value ?? localValue

  const select = (newValue: T) => {
    if (value === undefined) setLocalValue(newValue)
    onChange?.(newValue)
  }

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      // One column per choice, all the same width
      className={`grid auto-cols-fr grid-flow-col gap-2 ${className}`}
    >
      {options.map((option) => {
        const isSelected = option.value === selectedValue

        return (
          <label
            key={option.value}
            className={`${BASE_CLASSES} ${isSelected ? SELECTED_CLASSES : UNSELECTED_CLASSES}`}
          >
            <input
              type="radio"
              name={name ?? generatedName}
              value={option.value}
              checked={isSelected}
              onChange={() => select(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        )
      })}
    </div>
  )
}
