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
  id: number
  title: string
  level: Level
  // Course type, shown on the row ("Web")
  category: string
  moduleCount: number
  hours: number
  progress: number
}

// TODO: replace with the learner's courses from the API
const MY_COURSES: MyCourse[] = [
  { id: 1, title: 'JavaScript moderne', level: 'intermediate', category: 'Développement', moduleCount: 6, hours: 12, progress: 27 },
  { id: 2, title: 'Git et GitHub en équipe', level: 'intermediate', category: 'Outils', moduleCount: 4, hours: 5, progress: 50 },
  { id: 3, title: 'Bases de données & SQL', level: 'intermediate', category: 'Données', moduleCount: 5, hours: 8, progress: 0 },
  { id: 4, title: 'Premiers pas en Python', level: 'beginner', category: 'Développement', moduleCount: 5, hours: 8, progress: 100 },
]

// Status deduced from the progress
const courseStatus = (course: MyCourse): CourseStatus => {
  if (course.progress >= 100) return 'completed'
  if (course.progress > 0) return 'in_progress'
  return 'not_started'
}

const countByStatus = (status: CourseStatus) =>
  MY_COURSES.filter((course) => courseStatus(course) === status).length

const STATUS_OPTIONS: SegmentedSwitchOption<StatusFilter>[] = [
  { value: 'all', label: 'Tous', count: MY_COURSES.length },
  { value: 'in_progress', label: 'En cours', count: countByStatus('in_progress') },
  { value: 'not_started', label: 'À commencer', count: countByStatus('not_started') },
  { value: 'completed', label: 'Terminés', count: countByStatus('completed') },
]

export function MyCoursesPage() {
  const navigate = useNavigate()
  const [status, setStatus] = useState<StatusFilter>('all')

  // Courses matching the selected status, to display below
  const filteredCourses = MY_COURSES.filter(
    (course) => status === 'all' || courseStatus(course) === status,
  )

  return (
    <div>
      {/* ------------------------------ Header ------------------------------ */}
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-3">
          <h1 className="text-display-xl">Mes cours</h1>
          <p className="max-w-form text-body-lg text-ink-muted">
            {MY_COURSES.length} cours {MY_COURSES.length > 1 ? 'suivis' : 'suivi'} · reprenez là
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
        options={STATUS_OPTIONS}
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
          Aucun cours dans cette catégorie.
        </p>
      )}
      {/* -------------------------------------------------------------------- */}
    </div>
  )
}
