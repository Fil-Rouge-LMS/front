import { Course_Row, type Course } from './Course_Row'
import type { ActionMenuItem } from './Action_Menu'

type CourseListProps = {
  // Cours à afficher : un élément du tableau = une ligne
  courses: Course[]
  // Actions du menu « ⋯ » de chaque ligne, calculées pour chaque cours (facultatif)
  getActions?: (course: Course) => ActionMenuItem[]
  className?: string
}

// Liste de cours, une ligne par cours
export function Course_List({ courses, getActions, className = '' }: CourseListProps) {
  return (
    <ul className={`flex flex-col ${className}`}>
      {courses.map((course) => (
        <Course_Row key={course.id} course={course} actions={getActions?.(course)} />
      ))}
    </ul>
  )
}
