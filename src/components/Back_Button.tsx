import type { ButtonHTMLAttributes } from 'react'
import { ChevronLeft } from '../icon/ChevronLeft'

export type BackButtonStatus = 'default' | 'disabled'

type BackButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'disabled'> & {
  status?: BackButtonStatus
}

const STATUS_CLASSES: Record<BackButtonStatus, string> = {
  default: 'text-ink-subtle hover:text-ink-muted cursor-pointer',
  disabled: 'text-ink-disabled cursor-not-allowed',
}

export function Back_Button({
  status = 'default',
  type = 'button',
  className = '',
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
      <ChevronLeft />
      {children}
    </button>
  )
}
