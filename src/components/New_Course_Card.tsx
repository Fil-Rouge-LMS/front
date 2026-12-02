import { useId } from 'react'
import { LEVEL_LABELS, type Level } from '../utils/levels'
// import { ChevronRight } from '../icon/ChevronRight'

type NewCourseCardProps = {
  title: string
  level: Level
  moduleCount: number
  // Click on the course row
  onOpen?: () => void
  className?: string
}

// Card highlighting the latest course added to the catalog
export function New_Course_Card({
  title,
  level,
  moduleCount,
  onOpen,
  className = '',
}: NewCourseCardProps) {
  const titleId = useId()
  const details = `${LEVEL_LABELS[level]} · ${moduleCount} module${moduleCount > 1 ? 's' : ''}`

  return (
    <section
      aria-labelledby={titleId}
      className={`flex flex-col gap-4 rounded-3xl border border-line bg-surface p-6 ${className}`}
    >
      <h2 id={titleId} className="text-headline text-ink">
        Nouveau dans le catalogue
      </h2>

      <button
        type="button"
        onClick={onOpen}
        className="-mx-2 flex cursor-pointer items-center gap-4 rounded-xl px-2 py-2 text-left transition-colors hover:bg-surface-hover focus-visible:shadow-focus-ring focus-visible:outline-none"
      >
        {/* Course visual will go here later */}
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-body-lg font-semibold text-ink">{title}</span>
          <span className="text-body text-ink-muted">{details}</span>
        </span>

        <span
          aria-hidden="true"
          className="flex size-6 shrink-0 items-center justify-center text-ink"
        >
          {/* <ChevronRight /> */}
        </span>
      </button>
    </section>
  )
}
