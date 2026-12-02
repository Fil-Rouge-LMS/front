import type { HTMLAttributes } from 'react'

type OptionalBadgeProps = HTMLAttributes<HTMLSpanElement>

// Gray pill with a dashed border, counterpart of Required_Badge
export function Optional_Badge({
  className = '',
  children = 'Facultatif',
  ...props
}: OptionalBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-dashed border-ink-disabled bg-surface px-2 py-px text-label font-semibold whitespace-nowrap text-ink-muted ${className}`}
      {...props}
    >
      {children}
    </span>
  )
}
