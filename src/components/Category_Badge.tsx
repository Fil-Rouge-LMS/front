import type { HTMLAttributes } from 'react'

export type CategoryBadgeVariant = 'soft' | 'white'

type CategoryBadgeProps = HTMLAttributes<HTMLSpanElement> & {
  // soft : fond gris clair / white : fond blanc (ex. posé sur l'image d'une carte)
  variant?: CategoryBadgeVariant
}

// Pastille grise indiquant le type de leçon (ex. « Web »).
// Même taille que Level_Badge, le texte est libre.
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
