import { AxiosError, AxiosHeaders } from 'axios'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { apiClient } from './client'
import { fetchCourseProgram } from './course-program.api'

vi.mock('./client', () => ({
  apiClient: { get: vi.fn() },
}))

const get = vi.mocked(apiClient.get)

function httpError(status: number) {
  const config = { headers: new AxiosHeaders() }
  return new AxiosError('Request failed', 'ERR_BAD_REQUEST', config, null, {
    status,
    statusText: '',
    headers: {},
    config,
    data: { status: 'fail', data: { message: 'Cours introuvable.' } },
  })
}

describe('fetchCourseProgram', () => {
  beforeEach(() => {
    get.mockReset()
  })

  it('maps the program to the front format', async () => {
    get.mockResolvedValue({
      data: {
        status: 'success',
        data: {
          id: 'c1',
          title: 'HTML et CSS',
          description: null,
          theme: 'INTERNET_BASICS',
          level: 'INTERMEDIATE',
          status: 'DRAFT',
          visibility: 'PUBLIC',
          creator: { id: 't1', name: 'Julien Prof' },
          modules: [
            {
              id: 'm1',
              title: 'La structure HTML',
              position: 1,
              coverImageId: null,
              lessons: [{ id: 'l1', title: 'Les balises', position: 1, estimatedMinutes: 9 }],
            },
          ],
        },
      },
    })

    await expect(fetchCourseProgram('c1')).resolves.toEqual({
      status: 'success',
      program: {
        id: 'c1',
        title: 'HTML et CSS',
        description: '',
        theme: 'INTERNET_BASICS',
        level: 'intermediate',
        status: 'DRAFT',
        modules: [
          {
            id: 'm1',
            title: 'La structure HTML',
            position: 1,
            lessons: [{ id: 'l1', title: 'Les balises', position: 1, estimatedMinutes: 9 }],
          },
        ],
      },
    })
    expect(get).toHaveBeenCalledWith('/catalogue/courses/c1')
  })

  it('returns not-found on 404', async () => {
    get.mockRejectedValue(httpError(404))

    await expect(fetchCourseProgram('c1')).resolves.toEqual({ status: 'not-found' })
  })
})
