import type { HTMLAttributes } from 'react'
import { LEVEL_LABELS, type Level } from '../utils/levels'

export type { Level }

export type LevelBadgeVariant = 'soft' | 'white'

type LevelBadgeProps = HTMLAttributes<HTMLSpanElement> & {
  level: Level
  // soft : fond coloré clair / white : fond blanc (ex. posé sur l'image d'une carte)
  variant?: LevelBadgeVariant
}

// Couleur du texte de chaque niveau (variables de index.css)
const LEVEL_TEXT_CLASSES: Record<Level, string> = {
  beginner: 'text-beginner',
  intermediate: 'text-warning',
  advanced: 'text-brand',
}

// Couleur du fond de chaque niveau en style « soft »
const LEVEL_SOFT_BG_CLASSES: Record<Level, string> = {
  beginner: 'bg-beginner-soft',
  intermediate: 'bg-warning-soft',
  advanced: 'bg-brand-soft',
}

// Pastille de niveau : vert (débutant), orange (intermédiaire), bleu (avancé)
export function Level_Badge({
  level,
  variant = 'soft',
  className = '',
  ...props
}: LevelBadgeProps) {
  const bgClass = variant === 'white' ? 'bg-surface' : LEVEL_SOFT_BG_CLASSES[level]

  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-px text-label font-semibold whitespace-nowrap ${bgClass} ${LEVEL_TEXT_CLASSES[level]} ${className}`}
      {...props}
    >
      {LEVEL_LABELS[level]}
    </span>
  )
}
