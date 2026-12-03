import { useCallback, useEffect, useState } from 'react'
import { fetchCourseProgram, type CourseProgramResult } from '../api/course-program.api'

// Loads the program of a course. reload() fetches it again after a change
// (lesson or module added, deleted...), keeping the current one displayed.
export function useCourseProgram(courseId: string) {
  const [result, setResult] = useState<{ courseId: string; value: CourseProgramResult }>()
  const [version, setVersion] = useState(0)

  useEffect(() => {
    let isCancelled = false

    void fetchCourseProgram(courseId).then((value) => {
      if (!isCancelled) setResult({ courseId, value })
    })

    return () => {
      isCancelled = true
    }
  }, [courseId, version])

  const reload = useCallback(() => setVersion((current) => current + 1), [])

  // a result for another course (the URL changed) is not shown
  const current = result?.courseId === courseId ? result.value : undefined

  return {
    program: current?.status === 'success' ? current.program : undefined,
    failure: current && current.status !== 'success' ? current : undefined,
    isLoading: current === undefined,
    reload,
  }
}
