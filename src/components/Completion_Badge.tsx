import type { HTMLAttributes } from 'react'
import { Check } from '../icon/Check'

export type CompletionStatus = 'completed' | 'not_validated'

type CompletionBadgeProps = HTMLAttributes<HTMLSpanElement> & {
  status: CompletionStatus
}

// Texte et couleurs de chaque statut (variables de index.css)
const STATUSES: Record<CompletionStatus, { label: string; classes: string }> = {
  completed: { label: 'Terminé', classes: 'bg-success-soft text-success' },
  not_validated: { label: 'Pas encore validé', classes: 'bg-danger-soft text-danger' },
}

// Pastille de progression : verte avec une coche si terminé, rouge sinon.
// Même taille que Level_Badge. Le texte peut être remplacé (ex. « Cours terminé »).
export function Completion_Badge({
  status,
  className = '',
  children,
  ...props
}: CompletionBadgeProps) {
  const { label: defaultLabel, classes } = STATUSES[status]
  const label = children ?? defaultLabel

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-px text-label font-semibold whitespace-nowrap ${classes} ${className}`}
      {...props}
    >
      {status === 'completed' && <Check />}
      {label}
    </span>
  )
}
