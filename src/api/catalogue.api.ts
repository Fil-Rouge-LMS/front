import type { Level } from '../utils/levels'
import type { Theme } from '../utils/themes'
import { apiClient } from './client'

// The API writes levels in upper case, the front in lower case
type ApiLevel = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED'

const LEVEL_FROM_API: Record<ApiLevel, Level> = {
  BEGINNER: 'beginner',
  INTERMEDIATE: 'intermediate',
  ADVANCED: 'advanced',
}

const LEVEL_TO_API: Record<Level, ApiLevel> = {
  beginner: 'BEGINNER',
  intermediate: 'INTERMEDIATE',
  advanced: 'ADVANCED',
}

type ApiCatalogueItem = {
  id: string
  title: string
  description: string | null
  theme: Theme
  level: ApiLevel
  coverImageId: string | null
  createdAt: string
  moduleCount: number
  lessonCount: number
  totalMinutes: number
}

type ApiCataloguePage = {
  items: ApiCatalogueItem[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export type CatalogueCourse = {
  id: string
  title: string
  description: string
  theme: Theme
  level: Level
  // URL of the cover image, null when the course has none
  imageUrl: string | null
  moduleCount: number
  lessonCount: number
  totalMinutes: number
}

export type CataloguePage = {
  courses: CatalogueCourse[]
  total: number
  page: number
  limit: number
}

export type CatalogueFilters = {
  search?: string
  level?: Level
  theme?: Theme
  page?: number
  limit?: number
}

// The image route redirects to the stored file, so it can be used as <img src>
function imageUrl(imageId: string | null): string | null {
  return imageId ? `${apiClient.defaults.baseURL}/media/images/${imageId}` : null
}

function toCourse(item: ApiCatalogueItem): CatalogueCourse {
  return {
    id: item.id,
    title: item.title,
    description: item.description ?? '',
    theme: item.theme,
    level: LEVEL_FROM_API[item.level],
    imageUrl: imageUrl(item.coverImageId),
    moduleCount: item.moduleCount,
    lessonCount: item.lessonCount,
    totalMinutes: item.totalMinutes,
  }
}

// Published and public courses, newest first. Filtering and paging are done
// by the API.
export async function fetchCatalogue(filters: CatalogueFilters = {}): Promise<CataloguePage> {
  const { data } = await apiClient.get<{ status: 'success'; data: ApiCataloguePage }>(
    '/catalogue/courses',
    {
      params: {
        q: filters.search || undefined,
        level: filters.level ? LEVEL_TO_API[filters.level] : undefined,
        theme: filters.theme,
        page: filters.page,
        limit: filters.limit,
      },
    },
  )
  return {
    courses: data.data.items.map(toCourse),
    total: data.data.total,
    page: data.data.page,
    limit: data.data.limit,
  }
}
