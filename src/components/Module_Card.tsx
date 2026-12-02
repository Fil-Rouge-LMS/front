import { useId, useState, type ReactNode } from 'react'
import { Required_Badge } from './Required_Badge'
// import { Check } from '../icon/Check'
// import { Lock } from '../icon/Lock'
// import { ChevronDown } from '../icon/ChevronDown'

export type ModuleStatus = 'completed' | 'in_progress' | 'locked'

export type Module = {
  // Module number shown in "MODULE n" and in the tile
  number: number
  title: string
  status: ModuleStatus
  // true: "Obligatoire" badge, false: "Facultatif" badge
  required: boolean
  lessonCount: number
  // Number of lessons already done (shown when in progress: "2 / 4")
  completedLessons?: number
  // Number of quiz questions (without it, no quiz mentioned)
  quizQuestionCount?: number
}

// The module values (number, title, counts…) are passed directly as props
type ModuleCardProps = Module & {
  // Content shown when the module is open
  children?: ReactNode
  // Controlled mode: the open state comes from the parent
  open?: boolean
  // Uncontrolled mode: initial open state
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
}

// Card border, number tile, title and status pill colors for each status
const STATUSES: Record<
  ModuleStatus,
  { card: string; tile: string; title: string; pill: string }
> = {
  completed: {
    card: 'border border-line',
    tile: 'bg-success-soft text-success',
    title: 'text-ink',
    pill: 'bg-success-soft text-success',
  },
  in_progress: {
    card: 'border-2 border-brand',
    tile: 'bg-brand text-on-brand',
    title: 'text-ink',
    pill: 'bg-brand-soft text-brand',
  },
  locked: {
    card: 'border border-line',
    tile: 'bg-surface-subtle text-ink-subtle',
    title: 'text-ink',
    pill: 'bg-surface-subtle text-ink-muted',
  },
}

const plural = (count: number, word: string) => `${count} ${word}${count > 1 ? 's' : ''}`

function statusLabel({ status, completedLessons = 0, lessonCount }: Module) {
  if (status === 'completed') return 'Terminé'
  if (status === 'locked') return 'Verrouillé'
  return `En cours · ${completedLessons} / ${lessonCount}`
}

// Course module: number tile, "MODULE n" + required/optional badge, title,
// details, status pill and a chevron to open it
export function Module_Card({
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  className = '',
  ...module
}: ModuleCardProps) {
  const panelId = useId()
  const [localOpen, setLocalOpen] = useState(defaultOpen)
  const isOpen = open ?? localOpen
  const styles = STATUSES[module.status]

  const details = [
    plural(module.lessonCount, 'leçon'),
    module.quizQuestionCount !== undefined &&
      `Quiz de ${plural(module.quizQuestionCount, 'question')}`,
  ]
    .filter(Boolean)
    .join(' · ')

  const toggle = () => {
    const next = !isOpen
    setLocalOpen(next)
    onOpenChange?.(next)
  }

  return (
    <article className={`rounded-3xl bg-surface ${styles.card} ${className}`}>
      <button
        type="button"
        onClick={toggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="flex w-full cursor-pointer items-center gap-4 rounded-3xl px-5 py-5 text-left focus-visible:shadow-focus-ring focus-visible:outline-none"
      >
        {/* Tile: check when completed, lock when locked, number otherwise */}
        <span
          aria-hidden="true"
          className={`flex size-10 shrink-0 items-center justify-center rounded-md text-headline ${styles.tile}`}
        >
          {/* {module.status === 'completed' && <Check />} */}
          {/* {module.status === 'locked' && <Lock />} */}
          {module.status === 'in_progress' && module.number}
        </span>

        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="flex items-center gap-2">
            <span className="font-mono text-eyebrow text-ink-muted uppercase">
              Module {module.number}
            </span>
            {module.required ? (
              <Required_Badge variant="outline" />
            ) : (
              <span className="inline-flex items-center rounded-full border border-dashed border-ink-disabled bg-surface px-2 py-px text-label font-semibold whitespace-nowrap text-ink-muted">
                Facultatif
              </span>
            )}
          </span>
          <span className={`truncate text-headline ${styles.title}`}>{module.title}</span>
          <span className="truncate text-body-sm text-ink-subtle">{details}</span>
        </span>

        <span
          className={`shrink-0 rounded-full px-3 py-1 text-body-sm font-semibold whitespace-nowrap ${styles.pill}`}
        >
          {statusLabel(module)}
        </span>

        <span
          aria-hidden="true"
          className={`flex size-6 shrink-0 items-center justify-center text-ink-muted transition-transform ${isOpen ? 'rotate-180' : ''}`}
        >
          {/* <ChevronDown /> */}
        </span>
      </button>

      {isOpen && (
        <div id={panelId} className="animate-fade px-5 pb-5">
          {children}
        </div>
      )}
    </article>
  )
}
