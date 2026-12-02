import type { HTMLAttributes } from 'react'

export type CompletionStatus = 'completed' | 'not_validated'

type CompletionBadgeProps = HTMLAttributes<HTMLSpanElement> & {
  status: CompletionStatus
}

// Text and colors for each status
const STATUSES: Record<CompletionStatus, { label: string; classes: string }> = {
  completed: { label: 'Terminé', classes: 'bg-success-soft text-success' },
  not_validated: { label: 'Pas encore validé', classes: 'bg-danger-soft text-danger' },
}

// Progress badge: green with a checkmark when completed, red otherwise.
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
      {/* {status === 'completed' && } */}
      {label}
    </span>
  )
}
