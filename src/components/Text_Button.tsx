import type { ButtonHTMLAttributes } from 'react'

export type TextButtonStatus = 'default' | 'disabled'

type TextButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'disabled'> & {
  status?: TextButtonStatus
}

const STATUS_CLASSES: Record<TextButtonStatus, string> = {
  default: 'text-brand hover:text-brand-hover cursor-pointer',
  disabled: 'text-ink-disabled cursor-not-allowed',
}

export function Text_Button({
  status = 'default',
  type = 'button',
  className = '',
  children,
  ...props
}: TextButtonProps) {
  return (
    <button
      type={type}
      disabled={status === 'disabled'}
      className={`inline-flex min-h-9 items-center border-0 bg-transparent px-1 font-[inherit] text-body-sm font-medium transition-colors ${STATUS_CLASSES[status]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
