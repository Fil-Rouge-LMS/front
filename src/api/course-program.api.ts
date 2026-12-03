import { LEVEL_FROM_API, type ApiLevel, type Level } from '../utils/levels'
import type { Theme } from '../utils/themes'
import { apiFailure, type ApiFailure } from './api-error'
import { apiClient } from './client'

export type CourseStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED'

export type ProgramLesson = {
  id: string
  title: string
  position: number
  estimatedMinutes: number | null
}

export type ProgramModule = {
  id: string
  title: string
  position: number
  lessons: ProgramLesson[]
}

export type CourseProgram = {
  id: string
  title: string
  description: string
  theme: Theme
  level: Level
  status: CourseStatus
  modules: ProgramModule[]
}

type ApiCourseProgram = Omit<CourseProgram, 'level' | 'description' | 'modules'> & {
  level: ApiLevel
  description: string | null
  modules: (ProgramModule & { coverImageId: string | null })[]
}

export type CourseProgramResult = { status: 'success'; program: CourseProgram } | ApiFailure

// A course with its modules and lesson titles, in position order. Its
// managers also get it while it is a draft or archived.
export async function fetchCourseProgram(courseId: string): Promise<CourseProgramResult> {
  try {
    const { data } = await apiClient.get<{ data: ApiCourseProgram }>(
      `/catalogue/courses/${courseId}`,
    )
    const course = data.data
    return {
      status: 'success',
      program: {
        id: course.id,
        title: course.title,
        description: course.description ?? '',
        theme: course.theme,
        level: LEVEL_FROM_API[course.level],
        status: course.status,
        modules: course.modules.map((module) => ({
          id: module.id,
          title: module.title,
          position: module.position,
          lessons: module.lessons.map((lesson) => ({
            id: lesson.id,
            title: lesson.title,
            position: lesson.position,
            estimatedMinutes: lesson.estimatedMinutes,
          })),
        })),
      },
    }
  } catch (error) {
    return apiFailure(error)
  }
}
