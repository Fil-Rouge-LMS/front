import { useId, useState } from 'react'

export type ChoiceOption<T extends string = string> = {
  value: T
  label: string
}

type ChoiceGroupProps<T extends string> = {
  // Liste des choix : ajouter un élément au tableau ajoute un bouton
  options: ChoiceOption<T>[]
  // Mode contrôlé : la valeur vient du parent
  value?: T
  // Mode libre : valeur de départ, le composant gère ensuite son état tout seul
  defaultValue?: T
  onChange?: (value: T) => void
  // Nom du groupe lu par les lecteurs d'écran (ex. « Niveau »)
  'aria-label'?: string
  // Nom envoyé avec le formulaire (facultatif)
  name?: string
  className?: string
}

const BASE_CLASSES =
  'flex h-control-lg cursor-pointer items-center justify-center rounded-lg border px-4 text-center text-body-strong transition-colors has-[:focus-visible]:shadow-focus-ring'

const SELECTED_CLASSES = 'border-brand bg-brand-soft font-semibold text-brand'
const UNSELECTED_CLASSES = 'border-line-strong bg-surface text-ink hover:bg-surface-hover'

// Choix unique parmi plusieurs boutons de même largeur, sur une ligne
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
      // Autant de colonnes que de choix, toutes de la même largeur
      className={`grid auto-cols-fr grid-flow-col gap-2 ${className}`}
    >
      {options.map((option) => {
        const isSelected = option.value === selectedValue

        return (
          <label
            key={option.value}
            className={`${BASE_CLASSES} ${isSelected ? SELECTED_CLASSES : UNSELECTED_CLASSES}`}
          >
            {/* Vrai bouton radio, caché : gère le clavier (flèches) et les formulaires */}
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
