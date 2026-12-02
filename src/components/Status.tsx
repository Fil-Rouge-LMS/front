import type { HTMLAttributes } from 'react'

export type StatusType = 'published' | 'draft' | 'invitation_sent' | 'restricted'

type StatusProps = HTMLAttributes<HTMLSpanElement> & {
  status: StatusType
}

const STATUSES: Record<StatusType, { label: string; dotClass: string }> = {
  published: { label: 'Publié', dotClass: 'bg-success-dot' },
  draft: { label: 'Brouillon', dotClass: 'bg-ink-disabled' },
  invitation_sent: { label: 'Invitation envoyée', dotClass: 'bg-warning-dot' },
  restricted: { label: 'Accès restreint', dotClass: 'bg-ink-disabled' },
}

export function Status({ status, className = '', ...props }: StatusProps) {
  const { label, dotClass } = STATUSES[status]

  return (
    <span
      className={`inline-flex items-center gap-2 text-body-sm whitespace-nowrap text-ink-muted ${className}`}
      {...props}
    >
      <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${dotClass}`} />
      {label}
    </span>
  )
}
