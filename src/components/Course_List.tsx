import { Course_Row, type Course } from './Course_Row'
import type { ActionMenuItem } from './Action_Menu'

type CourseListProps = {
  // Courses to display: one array item = one row
  courses: Course[]
  // Actions for each row's "⋯" menu, computed per course
  getActions?: (course: Course) => ActionMenuItem[]
  className?: string
}

// List of courses, one row per course
export function Course_List({ courses, getActions, className = '' }: CourseListProps) {
  return (
    <ul className={`flex flex-col ${className}`}>
      {courses.map((course) => (
        <Course_Row key={course.id} course={course} actions={getActions?.(course)} />
      ))}
    </ul>
  )
}
