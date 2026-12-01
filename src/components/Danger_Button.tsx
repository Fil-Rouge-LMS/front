import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type DangerButtonStatus = 'default' | 'disabled' | 'pending'

type DangerButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'disabled'> & {
  status?: DangerButtonStatus
  // Icon before the text
  iconLeft?: ReactNode
  // Icon after the text
  iconRight?: ReactNode
}

const STATUS_CLASSES: Record<DangerButtonStatus, string> = {
  default: 'bg-danger hover:brightness-90 cursor-pointer',
  disabled: 'bg-disabled-fill cursor-not-allowed',
  pending: 'bg-danger cursor-not-allowed',
}

export function Danger_Button({
  status = 'default',
  type = 'button',
  className = '',
  iconLeft,
  iconRight,
  children,
  ...props
}: DangerButtonProps) {
  const isPending = status === 'pending'

  return (
    <button
      type={type}
      disabled={status !== 'default'}
      aria-busy={isPending}
      className={`relative inline-flex items-center justify-center rounded-full px-4 py-[9px] text-body-sm font-semibold text-on-brand no-underline transition ${STATUS_CLASSES[status]} ${className}`}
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
