type ResumeLessonBannerProps = {
  // Course of the lesson
  courseTitle: string
  // Lesson to resume
  lessonTitle: string
  // Line below the title
  subtitle: string
  // Course progress percentage
  progress: number
  onResume?: () => void
  onViewProgram?: () => void
  className?: string
}


export function Resume_Lesson_Banner({
  courseTitle,
  lessonTitle,
  subtitle,
  progress,
  onResume,
  onViewProgram,
  className = '',
}: ResumeLessonBannerProps) {
  const percent = Math.round(Math.min(100, Math.max(0, progress)))

  return (
    <section
      className={`rounded-3xl bg-linear-to-br from-brand-hover via-brand to-brand-light p-8 text-on-brand lg:p-10 ${className}`}
    >
      <p className="font-mono text-eyebrow text-on-brand/75 uppercase">
        Reprendre · {courseTitle}
      </p>

      <h2 className="mt-3 text-display">{lessonTitle}</h2>
      <p className="mt-3 text-body-lg text-on-brand/85">{subtitle}</p>

      {/* Course progress */}
      <div className="mt-6 flex max-w-lg items-center gap-4">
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

      {/* Actions */}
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
    </section>
  )
}
