import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { Check } from '../icon/Check'
import { ChevronDown } from '../icon/ChevronDown'

export type FilterOption<T extends string = string> = {
  value: T
  // Texte affiché dans la liste (ex. « Tous les niveaux »)
  label: string
  // Texte plus court affiché dans le bouton (ex. « Tous »). Par défaut : label
  shortLabel?: string
  // Nombre d'éléments correspondants, affiché à droite dans la liste
  count?: number
}

type FilterSelectProps<T extends string> = {
  // Nom du filtre affiché en gris dans le bouton (ex. « Niveau »)
  label: string
  // Liste des choix : ajouter un élément au tableau ajoute une ligne
  options: FilterOption<T>[]
  // Mode contrôlé : la valeur vient du parent
  value?: T
  // Mode libre : valeur de départ (par défaut le premier choix)
  defaultValue?: T
  onChange?: (value: T) => void
  className?: string
}

// Bouton « Niveau Tous ⌄ » qui ouvre en dessous une liste de choix avec leur nombre
export function Filter_Select<T extends string>({
  label,
  options,
  value,
  defaultValue,
  onChange,
  className = '',
}: FilterSelectProps<T>) {
  const id = useId()
  const [localValue, setLocalValue] = useState(defaultValue ?? options[0]?.value)
  const selectedValue = value ?? localValue
  const selectedOption = options.find((option) => option.value === selectedValue)
  // Un filtre est actif dès qu'on n'est plus sur le premier choix (« Tous »)
  const isFiltered = selectedValue !== options[0]?.value

  const [isOpen, setIsOpen] = useState(false)
  // Ligne survolée / choisie au clavier
  const [activeIndex, setActiveIndex] = useState(0)

  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  // Quand la liste s'ouvre : on lui donne le focus clavier
  // et on la ferme si on clique ailleurs dans la page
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
        className="relative inline-flex h-control-sm cursor-pointer items-center gap-1.5 rounded-md border border-line-strong bg-surface px-4 text-body transition-colors outline-none hover:bg-surface-hover focus-visible:shadow-focus-ring"
      >
        <span className="text-ink-subtle">{label}</span>
        <span className="font-semibold text-ink">
          {selectedOption?.shortLabel ?? selectedOption?.label}
        </span>
        <ChevronDown
          className={`ml-1.5 text-ink-subtle transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />

        {/* Pastille dans le coin, qui dépasse du bouton, quand un filtre est actif */}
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
          className="absolute top-full left-0 z-10 mt-2 min-w-64 animate-fade rounded-2xl border border-line bg-surface p-2 shadow-menu outline-none"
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
                <span className="flex-1 text-body-lg text-ink">{option.label}</span>
                {option.count !== undefined && (
                  <span className="text-body text-ink-subtle tabular-nums">{option.count}</span>
                )}
                {isSelected && <Check className="text-ink" />}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
