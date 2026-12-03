import { useId } from 'react'
import { Progress_Bar } from './Progress_Bar'
import { Text_Button } from './Text_Button'

export type CourseProgress = {
  title: string
  progress: number
}

type MyCoursesCardProps = {
  // One array item = one row, as many as needed
  courses: CourseProgress[]
  // Click on "Tout voir" (without it, no link)
  onSeeAll?: () => void
  className?: string
}

// Card listing the learner's courses: title, progress bar and percentage on each row
export function My_Courses_Card({ courses, onSeeAll, className = '' }: MyCoursesCardProps) {
  const titleId = useId()

  return (
    <section
      aria-labelledby={titleId}
      className={`flex flex-col rounded-3xl border border-line bg-surface p-6 ${className}`}
    >
      <div className="flex items-center justify-between gap-4 border-b border-line pb-3">
        <h2 id={titleId} className="text-headline text-ink">
          Mes cours
        </h2>
        {onSeeAll && <Text_Button onClick={onSeeAll}>Tout voir</Text_Button>}
      </div>

      {courses.length === 0 && (
        <p className="pt-4 text-body text-ink-muted">Vous ne suivez encore aucun cours.</p>
      )}

      <ul className="divide-y divide-line">
        {courses.map((course) => {
          const percent = Math.round(Math.min(100, Math.max(0, course.progress)))

          return (
            <li key={course.title} className="flex items-center gap-4 py-4">
              {/* Course icon will go here later */}
              <span className="min-w-0 flex-1 truncate text-body-lg text-ink">
                {course.title}
              </span>
              <Progress_Bar
                value={percent}
                aria-label={`Progression : ${course.title}`}
                className="w-24 shrink-0 sm:w-40"
              />
              <span className="w-12 shrink-0 text-right text-body-sm font-semibold text-ink tabular-nums">
                {percent} %
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
