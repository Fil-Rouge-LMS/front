import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type TextButtonStatus = 'default' | 'disabled'

type TextButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'disabled'> & {
  status?: TextButtonStatus
  // Icon before the text
  iconLeft?: ReactNode
  // Icon after the text
  iconRight?: ReactNode
}

const STATUS_CLASSES: Record<TextButtonStatus, string> = {
  default: 'text-brand hover:text-brand-hover cursor-pointer',
  disabled: 'text-ink-disabled cursor-not-allowed',
}

export function Text_Button({
  status = 'default',
  type = 'button',
  className = '',
  iconLeft,
  iconRight,
  children,
  ...props
}: TextButtonProps) {
  return (
    <button
      type={type}
      disabled={status === 'disabled'}
      className={`inline-flex min-h-9 items-center gap-1.5 border-0 bg-transparent px-1 font-[inherit] text-body-sm font-medium transition-colors ${STATUS_CLASSES[status]} ${className}`}
      {...props}
    >
      {iconLeft && <span aria-hidden="true" className="inline-flex shrink-0">{iconLeft}</span>}
      {children}
      {iconRight && <span aria-hidden="true" className="inline-flex shrink-0">{iconRight}</span>}
    </button>
  )
}
