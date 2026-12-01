import type { HTMLAttributes } from 'react'

export type RequiredBadgeVariant = 'soft' | 'outline'

type RequiredBadgeProps = HTMLAttributes<HTMLSpanElement> & {
  // soft: bluish background
  // outline: blue border on white background
  variant?: RequiredBadgeVariant
}

const VARIANT_CLASSES: Record<RequiredBadgeVariant, string> = {
  soft: 'border-transparent bg-brand-soft',
  outline: 'border-brand bg-surface',
}

export function Required_Badge({
  variant = 'soft',
  className = '',
  children = 'Obligatoire',
  ...props
}: RequiredBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-px text-label font-semibold whitespace-nowrap text-brand ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  )
}
