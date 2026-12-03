import { beforeEach, describe, expect, it, vi } from 'vitest'
import { apiClient } from './client'
import { fetchCatalogue } from './catalogue.api'

vi.mock('./client', () => ({
  apiClient: { get: vi.fn(), defaults: { baseURL: 'http://api.test/api' } },
}))

const get = vi.mocked(apiClient.get)

const apiItem = {
  id: 'c1',
  title: 'HTML et CSS',
  description: 'Construire ses premières pages web.',
  theme: 'INTERNET_BASICS',
  level: 'INTERMEDIATE',
  coverImageId: 'img-1',
  createdAt: '2026-12-01T10:00:00.000Z',
  moduleCount: 3,
  lessonCount: 12,
  totalMinutes: 150,
}

function answer(items: unknown[], extra: object = {}) {
  get.mockResolvedValue({
    data: {
      status: 'success',
      data: { items, total: items.length, page: 1, limit: 12, totalPages: 1, ...extra },
    },
  })
}

describe('fetchCatalogue', () => {
  beforeEach(() => {
    get.mockReset()
  })

  it('calls /catalogue/courses without filters', async () => {
    answer([])

    await fetchCatalogue()

    expect(get).toHaveBeenCalledWith('/catalogue/courses', {
      params: { q: undefined, level: undefined, theme: undefined, page: undefined, limit: undefined },
    })
  })

  it('sends the filters in the API format', async () => {
    answer([])

    await fetchCatalogue({
      search: 'html',
      level: 'advanced',
      theme: 'PROGRAMMING_BASICS',
      page: 2,
      limit: 6,
    })

    expect(get).toHaveBeenCalledWith('/catalogue/courses', {
      params: { q: 'html', level: 'ADVANCED', theme: 'PROGRAMMING_BASICS', page: 2, limit: 6 },
    })
  })

  it('leaves out an empty search', async () => {
    answer([])

    await fetchCatalogue({ search: '' })

    expect(get).toHaveBeenCalledWith('/catalogue/courses', {
      params: expect.objectContaining({ q: undefined }),
    })
  })

  it('maps the courses to the front format', async () => {
    answer([apiItem], { total: 30, page: 2 })

    await expect(fetchCatalogue()).resolves.toEqual({
      courses: [
        {
          id: 'c1',
          title: 'HTML et CSS',
          description: 'Construire ses premières pages web.',
          theme: 'INTERNET_BASICS',
          level: 'intermediate',
          imageUrl: 'http://api.test/api/media/images/img-1',
          moduleCount: 3,
          lessonCount: 12,
          totalMinutes: 150,
        },
      ],
      total: 30,
      page: 2,
      limit: 12,
    })
  })

  it('handles a course without description nor cover', async () => {
    answer([{ ...apiItem, description: null, coverImageId: null }])

    const { courses } = await fetchCatalogue()

    expect(courses[0].description).toBe('')
    expect(courses[0].imageUrl).toBeNull()
  })

  it('lets a request error through', async () => {
    get.mockRejectedValue(new Error('Network Error'))

    await expect(fetchCatalogue()).rejects.toThrow('Network Error')
  })
})
