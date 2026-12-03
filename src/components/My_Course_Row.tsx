import { Level_Badge } from './Level_Badge'
import { Category_Badge } from './Category_Badge'
import { Completion_Badge } from './Completion_Badge'
import { Progress_Bar } from './Progress_Bar'
import { Small_Primary_Button } from './Small_Primary_Button'
import { Secondary_Button } from './Secondary_Button'
import type { Level } from '../utils/levels'

export type MyCourseStatus = 'not_started' | 'in_progress' | 'completed'

type MyCourseRowProps = {
  title: string
  level: Level
  // Course type
  category: string
  moduleCount: number
  hours: number
  status: MyCourseStatus
  // Progress percentage, only used with status="in_progress"
  progress?: number
  // Click on the button: start, resume or review the course
  onOpen?: () => void
  className?: string
}

// Button text for each status
const ACTION_LABELS: Record<MyCourseStatus, string> = {
  not_started: 'Commencer',
  in_progress: 'Reprendre',
  completed: 'Revoir',
}

const plural = (count: number, word: string) => `${count} ${word}${count > 1 ? 's' : ''}`

// Horizontal row of an enrolled course
export function My_Course_Row({
  title,
  level,
  category,
  moduleCount,
  hours,
  status,
  progress = 0,
  onOpen,
  className = '',
}: MyCourseRowProps) {
  const percent = Math.round(Math.min(100, Math.max(0, progress)))

  return (
    <article
      className={`flex flex-col gap-5 rounded-2xl border border-line bg-surface p-5 sm:flex-row sm:items-center sm:gap-8 ${className}`}
    >
      {/* Course icon here later */}

      {/* Badges, title and details */}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Level_Badge level={level} />
          <Category_Badge>{category}</Category_Badge>
        </div>
        <h3 className="truncate text-headline text-ink">{title}</h3>
        <p className="text-body-sm text-ink-subtle">
          {plural(moduleCount, 'module')} · {hours} h
        </p>
      </div>

      {/* Progress: bar and percentage, or "completed" badge */}
      <div className="flex shrink-0 items-center gap-3 sm:w-56">
        {status === 'completed' ? (
          <Completion_Badge status="completed">Cours terminé</Completion_Badge>
        ) : (
          <>
            <Progress_Bar
              value={status === 'not_started' ? 0 : percent}
              thickness="thick"
              aria-label={`Progression : ${title}`}
              className="flex-1"
            />
            <span className="w-12 text-right text-body-sm font-semibold text-ink tabular-nums">
              {status === 'not_started' ? 0 : percent} %
            </span>
          </>
        )}
      </div>

      {/* Action */}
      <div className="shrink-0 sm:w-32 sm:text-right">
        {status === 'completed' ? (
          <Secondary_Button onClick={onOpen} aria-label={`Revoir ${title}`}>
            {ACTION_LABELS.completed}
          </Secondary_Button>
        ) : (
          <Small_Primary_Button onClick={onOpen} aria-label={`${ACTION_LABELS[status]} ${title}`}>
            {ACTION_LABELS[status]}
          </Small_Primary_Button>
        )}
      </div>
    </article>
  )
}
