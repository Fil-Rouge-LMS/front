import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type BackButtonStatus = 'default' | 'disabled'

type BackButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'disabled'> & {
  status?: BackButtonStatus
  // Icon before the text
  iconLeft?: ReactNode
  // Icon after the text
  iconRight?: ReactNode
}

const STATUS_CLASSES: Record<BackButtonStatus, string> = {
  default: 'text-ink-subtle hover:text-ink-muted cursor-pointer',
  disabled: 'text-ink-disabled cursor-not-allowed',
}

export function Back_Button({
  status = 'default',
  type = 'button',
  className = '',
  iconLeft,
  iconRight,
  children = 'Retour',
  ...props
}: BackButtonProps) {
  return (
    <button
      type={type}
      disabled={status === 'disabled'}
      className={`-ml-0.5 flex items-center gap-1 self-start border-0 bg-transparent p-0 text-body-sm font-medium no-underline transition-colors ${STATUS_CLASSES[status]} ${className}`}
      {...props}
    >
      {iconLeft && <span aria-hidden="true" className="inline-flex shrink-0">{iconLeft}</span>}
      {children}
      {iconRight && <span aria-hidden="true" className="inline-flex shrink-0">{iconRight}</span>}
    </button>
  )
}
