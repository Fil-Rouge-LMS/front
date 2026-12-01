import type { ButtonHTMLAttributes, ReactNode } from 'react'
// import { Link } from '../icon/Link'

export type CopyLinkButtonStatus = 'default' | 'disabled'

type CopyLinkButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'disabled'> & {
  status?: CopyLinkButtonStatus
  // Icon before the text
  iconLeft?: ReactNode
  // Icon after the text
  iconRight?: ReactNode
}

const STATUS_CLASSES: Record<CopyLinkButtonStatus, string> = {
  default: 'text-brand hover:bg-brand-tint cursor-pointer',
  disabled: 'text-ink-disabled cursor-not-allowed',
}

export function Copy_Link_Button({
  status = 'default',
  type = 'button',
  className = '',
  iconLeft,
  iconRight,
  children = 'Copier le lien',
  ...props
}: CopyLinkButtonProps) {
  return (
    <button
      type={type}
      disabled={status === 'disabled'}
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-line-strong bg-surface px-4 py-[9px] text-body-sm font-medium no-underline transition-colors ${STATUS_CLASSES[status]} ${className}`}
      {...props}
    >
      {/* <Link /> */}
      {iconLeft && <span aria-hidden="true" className="inline-flex shrink-0">{iconLeft}</span>}
      {children}
      {iconRight && <span aria-hidden="true" className="inline-flex shrink-0">{iconRight}</span>}
    </button>
  )
}
