import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type SecondaryButtonStatus = 'default' | 'disabled' | 'pending'

type SecondaryButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'disabled'> & {
  status?: SecondaryButtonStatus
  // Icon before the text
  iconLeft?: ReactNode
  // Icon after the text
  iconRight?: ReactNode
}

const STATUS_CLASSES: Record<SecondaryButtonStatus, string> = {
  default: 'text-ink hover:bg-surface-hover cursor-pointer',
  disabled: 'text-ink-disabled cursor-not-allowed',
  pending: 'text-ink cursor-not-allowed',
}

export function Secondary_Button({
  status = 'default',
  type = 'button',
  className = '',
  iconLeft,
  iconRight,
  children,
  ...props
}: SecondaryButtonProps) {
  const isPending = status === 'pending'

  return (
    <button
      type={type}
      disabled={status !== 'default'}
      aria-busy={isPending}
      className={`relative inline-flex items-center justify-center rounded-full border border-line-strong bg-surface px-4 py-[9px] text-body-sm font-medium no-underline transition-colors ${STATUS_CLASSES[status]} ${className}`}
      {...props}
    >
      <span className={`inline-flex items-center gap-2 ${isPending ? 'invisible' : ''}`}>
        {iconLeft && <span aria-hidden="true" className="inline-flex shrink-0">{iconLeft}</span>}
        {children}
        {iconRight && <span aria-hidden="true" className="inline-flex shrink-0">{iconRight}</span>}
      </span>

      {isPending && (
        <span
          aria-hidden="true"
          className="absolute size-4 animate-spin rounded-full border-2 border-ink/20 border-t-ink"
        />
      )}
    </button>
  )
}
