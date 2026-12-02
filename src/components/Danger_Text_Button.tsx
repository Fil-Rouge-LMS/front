import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type DangerTextButtonStatus = 'default' | 'disabled'

type DangerTextButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'disabled'> & {
  status?: DangerTextButtonStatus
  // Icon before the text
  iconLeft?: ReactNode
  // Icon after the text
  iconRight?: ReactNode
}

const STATUS_CLASSES: Record<DangerTextButtonStatus, string> = {
  default: 'text-danger hover:brightness-75 cursor-pointer',
  disabled: 'text-ink-disabled cursor-not-allowed',
}

export function Danger_Text_Button({
  status = 'default',
  type = 'button',
  className = '',
  iconLeft,
  iconRight,
  children,
  ...props
}: DangerTextButtonProps) {
  return (
    <button
      type={type}
      disabled={status === 'disabled'}
      className={`inline-flex min-h-9 items-center gap-1.5 border-0 bg-transparent px-1 font-[inherit] text-body-sm font-medium transition ${STATUS_CLASSES[status]} ${className}`}
      {...props}
    >
      {iconLeft && <span aria-hidden="true" className="inline-flex shrink-0">{iconLeft}</span>}
      {children}
      {iconRight && <span aria-hidden="true" className="inline-flex shrink-0">{iconRight}</span>}
    </button>
  )
}
