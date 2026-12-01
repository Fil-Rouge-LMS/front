import type { HTMLAttributes } from 'react'
import { LEVEL_LABELS, type Level } from '../utils/levels'

export type { Level }

export type LevelBadgeVariant = 'soft' | 'white'

type LevelBadgeProps = HTMLAttributes<HTMLSpanElement> & {
  level: Level
  // soft: light colored background / white: white background (e.g. on top of a card image)
  variant?: LevelBadgeVariant
}

// Text color for each level
const LEVEL_TEXT_CLASSES: Record<Level, string> = {
  beginner: 'text-beginner',
  intermediate: 'text-warning',
  advanced: 'text-brand',
}

// Background color for each level in "soft" style
const LEVEL_SOFT_BG_CLASSES: Record<Level, string> = {
  beginner: 'bg-beginner-soft',
  intermediate: 'bg-warning-soft',
  advanced: 'bg-brand-soft',
}

// Level badge: 
// beginner, intermediate, advanced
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
