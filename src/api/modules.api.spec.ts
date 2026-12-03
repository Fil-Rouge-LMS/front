import { AxiosError, AxiosHeaders } from 'axios'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { apiClient } from './client'
import { createModule, deleteModule } from './modules.api'

vi.mock('./client', () => ({
  apiClient: { post: vi.fn(), delete: vi.fn() },
}))

const post = vi.mocked(apiClient.post)
const del = vi.mocked(apiClient.delete)

function httpError(status: number, message: string) {
  const config = { headers: new AxiosHeaders() }
  return new AxiosError('Request failed', 'ERR_BAD_REQUEST', config, null, {
    status,
    statusText: '',
    headers: {},
    config,
    data: { status: 'fail', data: { message } },
  })
}

describe('modules api', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  it('createModule posts the title to the course', async () => {
    post.mockResolvedValue({
      data: { status: 'success', data: { id: 'm2', title: 'Flexbox', position: 3, courseId: 'c1' } },
    })

    await expect(createModule('c1', 'Flexbox')).resolves.toEqual({
      status: 'success',
      module: { id: 'm2', title: 'Flexbox', position: 3, courseId: 'c1' },
    })
    expect(post).toHaveBeenCalledWith('/catalogue/courses/c1/modules', { title: 'Flexbox' })
  })

  it('deleteModule deletes the module', async () => {
    del.mockResolvedValue({ data: { status: 'success', data: null } })

    await expect(deleteModule('m1')).resolves.toEqual({ status: 'success' })
    expect(del).toHaveBeenCalledWith('/catalogue/modules/m1')
  })

  it('returns the API message when the last module of a published course is deleted', async () => {
    const message = 'Un cours publié doit garder au moins un module.'
    del.mockRejectedValue(httpError(409, message))

    await expect(deleteModule('m1')).resolves.toEqual({ status: 'invalid', message })
  })
})
