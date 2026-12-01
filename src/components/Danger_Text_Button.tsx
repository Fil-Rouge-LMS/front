import type { ButtonHTMLAttributes } from 'react'

export type DangerTextButtonStatus = 'default' | 'disabled'

type DangerTextButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'disabled'> & {
  status?: DangerTextButtonStatus
}

const STATUS_CLASSES: Record<DangerTextButtonStatus, string> = {
  default: 'text-danger hover:brightness-75 cursor-pointer',
  disabled: 'text-ink-disabled cursor-not-allowed',
}

// Même style que Text_Button, mais en rouge pour les actions destructives
export function Danger_Text_Button({
  status = 'default',
  type = 'button',
  className = '',
  children,
  ...props
}: DangerTextButtonProps) {
  return (
    <button
      type={type}
      disabled={status === 'disabled'}
      className={`inline-flex min-h-9 items-center border-0 bg-transparent px-1 font-[inherit] text-body-sm font-medium transition ${STATUS_CLASSES[status]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
