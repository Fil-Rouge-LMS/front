import type { HTMLAttributes } from 'react'

type StepDotsProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  // Nombre total d'étapes
  total: number
  // Étape en cours
  current: number
}

// Indicateur d'étapes
// Étapes à venir en gris
export function Step_Dots({ total, current, className = '', ...props }: StepDotsProps) {
  return (
    <div
      role="img"
      aria-label={`Étape ${current} sur ${total}`}
      className={`flex items-center gap-2 ${className}`}
      {...props}
    >
      {Array.from({ length: total }, (_, index) => {
        const step = index + 1
        const stateClasses =
          step === current
            ? 'w-6 bg-brand'
            : step < current
              ? 'w-2 bg-brand-muted'
              : 'w-2 bg-line-strong'

        return (
          <span
            key={step}
            className={`h-2 rounded-full transition-[width,background-color] duration-300 ${stateClasses}`}
          />
        )
      })}
    </div>
  )
}
