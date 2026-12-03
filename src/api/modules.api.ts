import { apiFailure, type ApiFailure } from './api-error'
import { apiClient } from './client'

export type CourseModule = {
  id: string
  title: string
  position: number
  courseId: string
}

export type ModuleResult = { status: 'success'; module: CourseModule } | ApiFailure
export type DeleteModuleResult = { status: 'success' } | ApiFailure

// The new module goes last in its course
export async function createModule(courseId: string, title: string): Promise<ModuleResult> {
  try {
    const { data } = await apiClient.post<{ data: CourseModule }>(
      `/catalogue/courses/${courseId}/modules`,
      { title },
    )
    const { id, position } = data.data
    return { status: 'success', module: { id, title: data.data.title, position, courseId } }
  } catch (error) {
    return apiFailure(error)
  }
}

// Deletes the module with its lessons and quizzes
export async function deleteModule(moduleId: string): Promise<DeleteModuleResult> {
  try {
    await apiClient.delete(`/catalogue/modules/${moduleId}`)
    return { status: 'success' }
  } catch (error) {
    return apiFailure(error)
  }
}
