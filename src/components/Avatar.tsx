import type { HTMLAttributes } from 'react'
import { getInitials } from '../utils/getInitials'

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg'

type AvatarProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
  // Nom complet de la personne (ex. « Nadia Benali »), tel qu'il vient de la base de données
  name: string
  size?: AvatarSize
}

// Taille, texte et couleurs de chaque taille (variables de index.css)
const SIZE_CLASSES: Record<AvatarSize, string> = {
  xs: 'size-8 text-label bg-surface-subtle text-brand',
  sm: 'size-9 text-caption bg-surface-subtle text-brand',
  md: 'size-14 text-headline bg-brand-soft text-brand',
  lg: 'size-22 text-display bg-linear-to-br from-brand-light to-brand text-on-brand shadow-brand',
}

// Rond avec les initiales de la personne, en 4 tailles
export function Avatar({ name, size = 'sm', className = '', ...props }: AvatarProps) {
  return (
    <span
      role="img"
      aria-label={name}
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold select-none ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {getInitials(name)}
    </span>
  )
}
