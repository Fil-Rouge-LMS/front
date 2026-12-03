import { AxiosError, AxiosHeaders } from 'axios'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { apiClient } from './client'
import { createLesson, deleteLesson, fetchLesson, updateLesson } from './lessons.api'

vi.mock('./client', () => ({
  apiClient: { get: vi.fn(), post: vi.fn(), patch: vi.fn(), delete: vi.fn() },
}))

const get = vi.mocked(apiClient.get)
const post = vi.mocked(apiClient.post)
const patch = vi.mocked(apiClient.patch)
const del = vi.mocked(apiClient.delete)

const doc = { type: 'doc', content: [{ type: 'paragraph' }] }

const apiLesson = {
  id: 'l1',
  title: 'Les variables',
  content: doc,
  estimatedMinutes: 8,
  position: 2,
  moduleId: 'm1',
  courseId: 'c1',
}

const lesson = {
  id: 'l1',
  title: 'Les variables',
  content: doc,
  estimatedMinutes: 8,
  position: 2,
  moduleId: 'm1',
}

function httpError(status: number, data?: unknown) {
  const config = { headers: new AxiosHeaders() }
  return new AxiosError('Request failed', 'ERR_BAD_REQUEST', config, null, {
    status,
    statusText: '',
    headers: {},
    config,
    data,
  })
}

describe('lessons api', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  it('fetchLesson reads the lesson and drops the courseId', async () => {
    get.mockResolvedValue({ data: { status: 'success', data: apiLesson } })

    await expect(fetchLesson('l1')).resolves.toEqual({ status: 'success', lesson })
    expect(get).toHaveBeenCalledWith('/catalogue/lessons/l1')
  })

  it('createLesson posts the lesson to its module', async () => {
    post.mockResolvedValue({ data: { status: 'success', data: apiLesson } })

    await expect(createLesson('m1', { title: 'Les variables' })).resolves.toEqual({
      status: 'success',
      lesson,
    })
    expect(post).toHaveBeenCalledWith('/catalogue/modules/m1/lessons', { title: 'Les variables' })
  })

  it('updateLesson patches the title and the content', async () => {
    patch.mockResolvedValue({ data: { status: 'success', data: apiLesson } })

    await updateLesson('l1', { title: 'Les variables', content: doc })

    expect(patch).toHaveBeenCalledWith('/catalogue/lessons/l1', {
      title: 'Les variables',
      content: doc,
    })
  })

  it('deleteLesson deletes the lesson', async () => {
    del.mockResolvedValue({ data: { status: 'success', data: null } })

    await expect(deleteLesson('l1')).resolves.toEqual({ status: 'success' })
    expect(del).toHaveBeenCalledWith('/catalogue/lessons/l1')
  })

  it('returns the API message on a validation error', async () => {
    post.mockRejectedValue(httpError(400, { status: 'fail', data: { title: 'Saisissez un titre.' } }))

    await expect(createLesson('m1', { title: '' })).resolves.toEqual({
      status: 'invalid',
      message: 'Saisissez un titre.',
    })
  })

  it('returns the API message on a conflict', async () => {
    const message = 'Dans un cours publié, chaque module doit garder au moins une leçon.'
    del.mockRejectedValue(httpError(409, { status: 'fail', data: { message } }))

    await expect(deleteLesson('l1')).resolves.toEqual({ status: 'invalid', message })
  })

  it('returns forbidden on 403', async () => {
    patch.mockRejectedValue(httpError(403, { status: 'fail', data: { message: 'Interdit' } }))

    await expect(updateLesson('l1', { title: 'x' })).resolves.toEqual({ status: 'forbidden' })
  })

  it('returns not-found on 404', async () => {
    get.mockRejectedValue(httpError(404, { status: 'fail', data: { message: 'Leçon introuvable.' } }))

    await expect(fetchLesson('l1')).resolves.toEqual({ status: 'not-found' })
  })

  it('returns unavailable on a server or network error', async () => {
    get.mockRejectedValueOnce(httpError(500))
    get.mockRejectedValueOnce(new Error('Network Error'))

    await expect(fetchLesson('l1')).resolves.toEqual({ status: 'unavailable' })
    await expect(fetchLesson('l1')).resolves.toEqual({ status: 'unavailable' })
  })
})
