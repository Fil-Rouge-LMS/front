import type { JSONContent } from '@tiptap/react'
import { isAxiosError } from 'axios'
import { failMessage } from './api-error'
import { apiClient } from './client'

export type Lesson = {
  id: string
  title: string
  // Tiptap document
  content: JSONContent
  estimatedMinutes: number | null
  position: number
  moduleId: string
}

export type LessonInput = {
  title: string
  // left out on creation: the API stores an empty document
  content?: JSONContent
}

type Failure =
  // refused by the API: the message comes from it, already in French
  | { status: 'invalid'; message: string }
  | { status: 'forbidden' }
  | { status: 'not-found' }
  | { status: 'unavailable' }

export type LessonResult = { status: 'success'; lesson: Lesson } | Failure
export type DeleteLessonResult = { status: 'success' } | Failure

function apiFailure(error: unknown): Failure {
  const status = isAxiosError(error) ? error.response?.status : undefined
  if (status === 403) return { status: 'forbidden' }
  if (status === 404) return { status: 'not-found' }
  const message = failMessage(error)
  // 400 (validation) and 409 (e.g. the last lesson of a published module)
  if (status && status >= 400 && status < 500 && message) {
    return { status: 'invalid', message }
  }
  return { status: 'unavailable' }
}

// Every lesson route answers { status: 'success', data: lesson }; the
// courseId sent by some of them is not used here
function toLesson(data: Lesson): Lesson {
  return {
    id: data.id,
    title: data.title,
    content: data.content,
    estimatedMinutes: data.estimatedMinutes,
    position: data.position,
    moduleId: data.moduleId,
  }
}

export async function fetchLesson(lessonId: string): Promise<LessonResult> {
  try {
    const { data } = await apiClient.get<{ data: Lesson }>(`/catalogue/lessons/${lessonId}`)
    return { status: 'success', lesson: toLesson(data.data) }
  } catch (error) {
    return apiFailure(error)
  }
}

// The new lesson goes last in its module
export async function createLesson(moduleId: string, input: LessonInput): Promise<LessonResult> {
  try {
    const { data } = await apiClient.post<{ data: Lesson }>(
      `/catalogue/modules/${moduleId}/lessons`,
      input,
    )
    return { status: 'success', lesson: toLesson(data.data) }
  } catch (error) {
    return apiFailure(error)
  }
}

export async function updateLesson(lessonId: string, input: LessonInput): Promise<LessonResult> {
  try {
    const { data } = await apiClient.patch<{ data: Lesson }>(
      `/catalogue/lessons/${lessonId}`,
      input,
    )
    return { status: 'success', lesson: toLesson(data.data) }
  } catch (error) {
    return apiFailure(error)
  }
}

export async function deleteLesson(lessonId: string): Promise<DeleteLessonResult> {
  try {
    await apiClient.delete(`/catalogue/lessons/${lessonId}`)
    return { status: 'success' }
  } catch (error) {
    return apiFailure(error)
  }
}
