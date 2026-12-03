export type Level = 'beginner' | 'intermediate' | 'advanced'

// Display name for each level
export const LEVEL_LABELS: Record<Level, string> = {
  beginner: 'Débutant',
  intermediate: 'Intermédiaire',
  advanced: 'Avancé',
}

// The API writes levels in upper case
export type ApiLevel = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED'

export const LEVEL_FROM_API: Record<ApiLevel, Level> = {
  BEGINNER: 'beginner',
  INTERMEDIATE: 'intermediate',
  ADVANCED: 'advanced',
}

export const LEVEL_TO_API: Record<Level, ApiLevel> = {
  beginner: 'BEGINNER',
  intermediate: 'INTERMEDIATE',
  advanced: 'ADVANCED',
}
