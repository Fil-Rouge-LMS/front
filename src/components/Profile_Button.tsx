import type { ButtonHTMLAttributes } from 'react'
import { getInitials } from '../utils/getInitials'
// import { ChevronDown } from '../icon/ChevronDown'

type ProfileButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  // User's full name
  name: string
  // Role shown below the name (e.g. "Apprenante")
  role: string
}

// Connected user: initials with a green online dot, name, role and a chevron
export function Profile_Button({
  name,
  role,
  type = 'button',
  className = '',
  ...props
}: ProfileButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex cursor-pointer items-center gap-3 rounded-xl p-1 pr-2 text-left transition-colors hover:bg-surface-hover focus-visible:shadow-focus-ring focus-visible:outline-none ${className}`}
      {...props}
    >
      {/* Initials with the online dot in the bottom-right corner */}
      <span
        aria-hidden="true"
        className="relative inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-soft text-body-strong font-semibold text-brand select-none"
      >
        {getInitials(name)}
        <span className="absolute -right-0.5 -bottom-0.5 size-3.5 rounded-full border-2 border-surface bg-success" />
      </span>

      <span className="flex min-w-0 flex-col">
        <span className="truncate text-body-lg font-semibold text-ink">{name}</span>
        <span className="truncate text-body-sm text-ink-muted">{role}</span>
      </span>

      <span
        aria-hidden="true"
        className="ml-2 flex size-5 shrink-0 items-center justify-center text-ink-muted"
      >
        {/* <ChevronDown /> */}
      </span>
    </button>
  )
}
