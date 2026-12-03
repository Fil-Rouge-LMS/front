import { LEVEL_LABELS, type Level } from '../utils/levels'
// import { Play } from '../icon/Play'
// import { Quiz } from '../icon/Quiz'

export type ResumeStepKind = 'current' | 'lesson' | 'quiz'

export type ResumeStep = {
  // current: lesson in progress
  kind: ResumeStepKind
  title: string
  subtitle: string
  // Shown in the box for a "lesson" step
  number?: number
  // Page to open on click (without it, the step is not clickable)
  to?: string
}

type ResumeCourseBannerProps = {
  courseTitle: string
  level: Level
  progress: number
  // Current lesson, next lesson, module quiz...
  steps: ResumeStep[]
  onResume?: () => void
  onViewProgram?: () => void
  className?: string
}


// Banner
export function Resume_Course_Banner({
  courseTitle,
  level,
  progress,
  onResume,
  onViewProgram,
  className = '',
}: ResumeCourseBannerProps) {
  const percent = Math.round(Math.min(100, Math.max(0, progress)))

  return (
    <section
      className={`grid items-center gap-10 rounded-3xl bg-linear-to-br from-brand-hover via-brand to-brand-light p-8 text-on-brand lg:grid-cols-2 lg:p-10 ${className}`}
    >
      {/* Left: course, progress and actions */}
      <div className="flex flex-col">
        <p className="font-mono text-eyebrow text-on-brand/75 uppercase">
          En cours · {LEVEL_LABELS[level]}
        </p>

        <h2 className="mt-3 text-display">
          Reprenez « {courseTitle} » là où vous l'avez laissé
        </h2>

        <div className="mt-5 flex max-w-md items-center gap-4">
          <div
            role="progressbar"
            aria-label="Progression du cours"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-on-brand/20"
          >
            <div className="h-full rounded-full bg-on-brand" style={{ width: `${percent}%` }} />
          </div>
          <span className="text-body-sm font-semibold tabular-nums">{percent} %</span>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={onResume}
            className="inline-flex h-control-lg cursor-pointer items-center rounded-full bg-surface px-6 text-body-strong font-semibold text-brand transition-colors hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-brand"
          >
            Reprendre la leçon
          </button>
          <button
            type="button"
            onClick={onViewProgram}
            className="cursor-pointer rounded-xs text-body-strong font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-on-brand"
          >
            Voir le programme
          </button>
        </div>
      </div>

      
    </section>
  )
}
