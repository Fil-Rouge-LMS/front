import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
// import { Check } from '../icon/Check'
import Chevron from '../icon/Chevron'

export type FilterOption<T extends string = string> = {
  value: T
  // Text shown in the list
  label: string
  // Shorter text shown in the button. Defaults to label
  shortLabel?: string
  // Number of matching items
  count?: number
}

type FilterSelectProps<T extends string> = {
  // Filter name
  label: string
  // List of choices
  options: FilterOption<T>[]
  // Controlled mode: the value comes from the parent
  value?: T
  // Uncontrolled mode: initial value (defaults to the first choice)
  defaultValue?: T
  onChange?: (value: T) => void
  align?: 'left' | 'right'
  className?: string
}

// Button that opens a dropdown list of choices with their counts
export function Filter_Select<T extends string>({
  label,
  options,
  value,
  defaultValue,
  onChange,
  align = 'left',
  className = '',
}: FilterSelectProps<T>) {
  const id = useId()
  const [localValue, setLocalValue] = useState(defaultValue ?? options[0]?.value)
  const selectedValue = value ?? localValue
  const selectedOption = options.find((option) => option.value === selectedValue)
  // A filter is active as soon as the first choice ("all") is no longer selected
  const isFiltered = selectedValue !== options[0]?.value

  const [isOpen, setIsOpen] = useState(false)
  // Row hovered / highlighted with the keyboard
  const [activeIndex, setActiveIndex] = useState(0)

  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  // When the list opens: give it keyboard focus
  // and close it when clicking elsewhere on the page
  useEffect(() => {
    if (!isOpen) return
    listRef.current?.focus()

    const handleClickOutside = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen])

  const open = () => {
    const selectedIndex = options.findIndex((option) => option.value === selectedValue)
    setActiveIndex(Math.max(0, selectedIndex))
    setIsOpen(true)
  }

  const close = () => {
    setIsOpen(false)
    buttonRef.current?.focus()
  }

  const select = (newValue: T) => {
    if (value === undefined) setLocalValue(newValue)
    onChange?.(newValue)
    close()
  }

  const handleButtonKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      open()
    }
  }

  const handleListKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        setActiveIndex((index) => Math.min(index + 1, options.length - 1))
        break
      case 'ArrowUp':
        event.preventDefault()
        setActiveIndex((index) => Math.max(index - 1, 0))
        break
      case 'Home':
        event.preventDefault()
        setActiveIndex(0)
        break
      case 'End':
        event.preventDefault()
        setActiveIndex(options.length - 1)
        break
      case 'Enter':
      case ' ':
        event.preventDefault()
        select(options[activeIndex].value)
        break
      case 'Escape':
        event.preventDefault()
        close()
        break
      case 'Tab':
        setIsOpen(false)
        break
    }
  }

  const listId = `${id}-list`
  const optionId = (index: number) => `${id}-option-${index}`

  return (
    <div ref={rootRef} className={`relative inline-block ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? listId : undefined}
        onClick={() => (isOpen ? setIsOpen(false) : open())}
        onKeyDown={handleButtonKeyDown}
        className={`relative inline-flex h-control-sm cursor-pointer items-center gap-1.5 rounded-md border bg-surface px-4 text-caption transition-colors outline-none hover:bg-surface-hover focus-visible:shadow-focus-ring ${
          // Blue border while the list is open
          isOpen ? 'border-brand' : 'border-line-strong'
        }`}
      >
        <span className="text-ink-subtle">{label}</span>
        <span className="font-semibold text-ink">
          {selectedOption?.shortLabel ?? selectedOption?.label}
        </span>
        <Chevron
          direction="down"
          className={`ml-1.5 size-4 text-ink-subtle transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />

        {/* Dot in the corner, overlapping the button edge, when a filter is active */}
        {isFiltered && (
          <span
            aria-hidden="true"
            className="absolute -top-1 -right-1 size-2.5 rounded-full bg-brand ring-2 ring-surface"
          />
        )}
      </button>

      {isOpen && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-label={label}
          aria-activedescendant={optionId(activeIndex)}
          onKeyDown={handleListKeyDown}
          className={`absolute top-full z-10 mt-2 min-w-64 animate-fade rounded-2xl border border-line bg-surface p-2 shadow-menu outline-none ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          {options.map((option, index) => {
            const isSelected = option.value === selectedValue
            const isActive = index === activeIndex

            return (
              <li
                key={option.value}
                id={optionId(index)}
                role="option"
                aria-selected={isSelected}
                onClick={() => select(option.value)}
                onMouseEnter={() => setActiveIndex(index)}
                className={`flex cursor-pointer items-center gap-3 rounded-sm px-4 py-2 ${isActive ? 'bg-surface-subtle' : ''}`}
              >
                <span className="flex-1 text-caption text-ink">{option.label}</span>
                {option.count !== undefined && (
                  <span className="text-caption text-ink-subtle tabular-nums">{option.count}</span>
                )}
                {/* {isSelected && <Check className="text-ink" />} */}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
