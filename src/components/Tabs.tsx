import { useRef, useState, type KeyboardEvent } from 'react'

export type TabItem<T extends string = string> = {
  value: T
  label: string
  count?: number
}

type TabsProps<T extends string> = {
  tabs: TabItem<T>[]
  value?: T
  defaultValue?: T
  onChange?: (value: T) => void
  'aria-label'?: string
  className?: string
}

export function Tabs<T extends string>({
  tabs,
  value,
  defaultValue,
  onChange,
  'aria-label': ariaLabel,
  className = '',
}: TabsProps<T>) {
  const [localValue, setLocalValue] = useState(defaultValue ?? tabs[0]?.value)
  const selectedValue = value ?? localValue
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const select = (newValue: T) => {
    if (value === undefined) setLocalValue(newValue)
    onChange?.(newValue)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number
    switch (event.key) {
      case 'ArrowRight':
        nextIndex = (index + 1) % tabs.length
        break
      case 'ArrowLeft':
        nextIndex = (index - 1 + tabs.length) % tabs.length
        break
      case 'Home':
        nextIndex = 0
        break
      case 'End':
        nextIndex = tabs.length - 1
        break
      default:
        return
    }
    event.preventDefault()
    tabRefs.current[nextIndex]?.focus()
    select(tabs[nextIndex].value)
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`flex gap-6 border-b border-line ${className}`}
    >
      {tabs.map((tab, index) => {
        const isSelected = tab.value === selectedValue

        return (
          <button
            key={tab.value}
            ref={(element) => {
              tabRefs.current[index] = element
            }}
            type="button"
            role="tab"
            aria-selected={isSelected}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => select(tab.value)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={`-mb-px flex cursor-pointer items-baseline gap-1 border-b-2 pb-3 text-body-lg transition-colors outline-none focus-visible:text-brand ${
              isSelected
                ? 'border-brand font-semibold text-ink'
                : 'border-transparent font-medium text-ink-subtle hover:text-ink-muted'
            }`}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span className="font-medium text-ink-subtle tabular-nums">{tab.count}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}
