import { useId } from 'react'
import { getInitials } from '../utils/getInitials'

type InstructorCardProps = {
  // Instructor's full name
  name: string
  // Job title shown below the name
  role: string
  className?: string
}

// Side card showing the course instructor: initials, name and job title
export function Instructor_Card({ name, role, className = '' }: InstructorCardProps) {
  const titleId = useId()

  return (
    <section
      aria-labelledby={titleId}
      className={`flex flex-col gap-4 rounded-3xl border border-line bg-surface p-6 ${className}`}
    >
      <h2 id={titleId} className="text-headline text-ink">
        Votre formateur
      </h2>

      <div className="flex items-center gap-4">
        {/* Decorative: the name is written right next to it */}
        <span
          aria-hidden="true"
          className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-warning-soft text-body-strong font-semibold text-warning select-none"
        >
          {getInitials(name)}
        </span>

        <div className="flex min-w-0 flex-col">
          <span className="truncate text-body-strong font-semibold text-ink">{name}</span>
          <span className="truncate text-body-sm text-ink-muted">{role}</span>
        </div>
      </div>
    </section>
  )
}
