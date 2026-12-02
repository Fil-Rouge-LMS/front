import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type PrimaryButtonStatus = 'default' | 'disabled' | 'pending'

type PrimaryButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'disabled'> & {
  status?: PrimaryButtonStatus
  // Icon before the text
  iconLeft?: ReactNode
  // Icon after the text
  iconRight?: ReactNode
}

const STATUS_CLASSES: Record<PrimaryButtonStatus, string> = {
  default: 'bg-brand hover:bg-brand-hover cursor-pointer',
  disabled: 'bg-disabled-fill cursor-not-allowed',
  pending: 'bg-brand cursor-not-allowed',
}

export function Primary_Button({
  status = 'default',
  type = 'button',
  className = '',
  iconLeft,
  iconRight,
  children,
  ...props
}: PrimaryButtonProps) {
  const isPending = status === 'pending'

  return (
    <button
      type={type}
      disabled={status !== 'default'}
      aria-busy={isPending}
      className={`relative inline-flex w-full items-center justify-center rounded-full px-4 py-[9px] text-body-sm font-semibold text-on-brand no-underline transition-colors ${STATUS_CLASSES[status]} ${className}`}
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
          className="absolute size-4 animate-spin rounded-full border-2 border-on-brand/30 border-t-on-brand"
        />
      )}
    </button>
  )
}
