import { useId } from 'react'
import { Switch, type SwitchProps } from './Switch'

type SwitchRowProps = Omit<SwitchProps, 'aria-labelledby' | 'aria-describedby'> & {
  // Texte principal à gauche
  label: string
  // Sous-titre gris facultatif sous le texte
  description?: string
}

export function Switch_Row({ label, description, id, ...switchProps }: SwitchRowProps) {
  const generatedId = useId()
  const switchId = id ?? generatedId
  const labelId = `${switchId}-label`
  const descriptionId = `${switchId}-description`

  return (
    <div className="flex w-full items-center justify-between gap-4">
      <label htmlFor={switchId} className="flex min-w-0 cursor-pointer flex-col gap-0.5">
        <span id={labelId} className="text-body-strong text-ink">
          {label}
        </span>
        {description && (
          <span id={descriptionId} className="text-body-sm text-ink-subtle">
            {description}
          </span>
        )}
      </label>

      <Switch
        id={switchId}
        aria-labelledby={labelId}
        aria-describedby={description ? descriptionId : undefined}
        {...switchProps}
      />
    </div>
  )
}
