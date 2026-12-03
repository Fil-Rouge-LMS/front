import { useState } from 'react'
import { useNavigate } from 'react-router'
import { My_Course_Row, type MyCourseStatus } from '../../components/My_Course_Row'
import { Secondary_Button } from '../../components/Secondary_Button'
import {
  Segmented_Switch,
  type SegmentedSwitchOption,
} from '../../components/Segmented_Switch'
import type { Level } from '../../utils/levels'

type CourseStatus = MyCourseStatus
type StatusFilter = 'all' | CourseStatus

type MyCourse = {
  id: string
  title: string
  level: Level
  // Course type, shown on the row ("Web")
  category: string
  moduleCount: number
  hours: number
  progress: number
}

// Status deduced from the progress
const courseStatus = (course: MyCourse): CourseStatus => {
  if (course.progress >= 100) return 'completed'
  if (course.progress > 0) return 'in_progress'
  return 'not_started'
}

export function MyCoursesPage() {
  const navigate = useNavigate()
  const [status, setStatus] = useState<StatusFilter>('all')

  // TODO: load the learner's courses once the API exposes the enrollments
  const myCourses: MyCourse[] = []

  const countByStatus = (value: CourseStatus) =>
    myCourses.filter((course) => courseStatus(course) === value).length

  const statusOptions: SegmentedSwitchOption<StatusFilter>[] = [
    { value: 'all', label: 'Tous', count: myCourses.length },
    { value: 'in_progress', label: 'En cours', count: countByStatus('in_progress') },
    { value: 'not_started', label: 'À commencer', count: countByStatus('not_started') },
    { value: 'completed', label: 'Terminés', count: countByStatus('completed') },
  ]

  // Courses matching the selected status, to display below
  const filteredCourses = myCourses.filter(
    (course) => status === 'all' || courseStatus(course) === status,
  )

  return (
    <div>
      {/* ------------------------------ Header ------------------------------ */}
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-3">
          <h1 className="text-display-xl">Mes cours</h1>
          <p className="max-w-form text-body-lg text-ink-muted">
            {myCourses.length} cours {myCourses.length > 1 ? 'suivis' : 'suivi'} · reprenez là
            où vous vous êtes arrêté.
          </p>
        </div>

        <Secondary_Button onClick={() => navigate('/catalogue')}>
          Trouver un autre cours
        </Secondary_Button>
      </header>
      {/* -------------------------------------------------------------------- */}

      {/* ------------------------------ Content ----------------------------- */}
      <Segmented_Switch
        aria-label="Filtrer mes cours"
        options={statusOptions}
        value={status}
        onChange={setStatus}
        className="mt-12"
      />

      {/* Course rows, one below the other */}
      {filteredCourses.length > 0 ? (
        <ul className="mt-8 flex flex-col gap-4">
          {filteredCourses.map((course) => (
            <li key={course.id}>
              <My_Course_Row
                title={course.title}
                level={course.level}
                category={course.category}
                moduleCount={course.moduleCount}
                hours={course.hours}
                status={courseStatus(course)}
                progress={course.progress}
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-8 rounded-2xl border border-dashed border-line-dashed p-10 text-center text-body text-ink-muted">
          {myCourses.length === 0
            ? 'Vous ne suivez encore aucun cours. Inscrivez-vous depuis le catalogue.'
            : 'Aucun cours dans cette catégorie.'}
        </p>
      )}
      {/* -------------------------------------------------------------------- */}
    </div>
  )
}
