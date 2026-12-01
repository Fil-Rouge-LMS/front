import type { ButtonHTMLAttributes } from 'react'

export type DangerButtonStatus = 'default' | 'disabled' | 'pending'

type DangerButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'disabled'> & {
  status?: DangerButtonStatus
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
      <span className={isPending ? 'invisible' : undefined}>{children}</span>

      {isPending && (
        <span
          aria-hidden="true"
          className="absolute size-4 animate-spin rounded-full border-2 border-on-brand/30 border-t-on-brand"
        />
      )}
    </button>
  )
}
