import { Status, type StatusType } from './Status'
import { Action_Menu, type ActionMenuItem } from './Action_Menu'
import { LEVEL_LABELS, type Level } from '../utils/levels'

export type Course = {
  id: string
  title: string
  // Instructor name
  instructor: string
  level: Level
  moduleCount: number
  learnerCount: number
  status: StatusType
}

type CourseRowProps = {
  course: Course
  // Actions for the "⋯" menu (without actions, no menu)
  actions?: ActionMenuItem[]
}

const plural = (count: number, word: string) => `${count} ${word}${count > 1 ? 's' : ''}`

// List row: title, "instructor · level · modules · learners", status
export function Course_Row({ course, actions }: CourseRowProps) {
  const details = [
    course.instructor,
    LEVEL_LABELS[course.level],
    plural(course.moduleCount, 'module'),
    plural(course.learnerCount, 'apprenant'),
  ].join(' · ')

  return (
    <li className="flex items-center gap-4 border-b border-line py-4">
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-body-strong text-ink">{course.title}</span>
        <span className="truncate text-body-sm text-ink-subtle">{details}</span>
      </div>

      <Status status={course.status} />

      {actions && <Action_Menu aria-label={`Actions pour ${course.title}`} items={actions} />}
    </li>
  )
}
