import type { HTMLAttributes } from 'react'

export type CategoryBadgeVariant = 'soft' | 'white'

type CategoryBadgeProps = HTMLAttributes<HTMLSpanElement> & {
  // soft: light gray background / white: white background
  variant?: CategoryBadgeVariant
}

// Gray pill showing the lesson type (e.g. "Web").
// Same size as Level_Badge, the text is free.
export function Category_Badge({
  variant = 'soft',
  className = '',
  children,
  ...props
}: CategoryBadgeProps) {
  const bgClass = variant === 'white' ? 'bg-surface' : 'bg-surface-subtle'

  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-px text-label font-semibold whitespace-nowrap text-ink-secondary ${bgClass} ${className}`}
      {...props}
    >
      {children}
    </span>
  )
}
