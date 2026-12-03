import { useState } from 'react'
import { Search_Bar } from '../../components/Search_Bar'
import { Filter_Select, type FilterOption } from '../../components/Filter_Select'
import { Course_Card } from '../../components/Course_Card'
import { Pagination } from '../../components/Pagination'
import { useCatalogue } from '../../hooks/useCatalogue'
import { useDebouncedValue } from '../../hooks/useDebouncedValue'
import { LEVEL_LABELS, type Level } from '../../utils/levels'
import { THEME_LABELS, type Theme } from '../../utils/themes'

type LevelFilter = 'all' | Level
type ThemeFilter = 'all' | Theme

// "Tous" first, then one choice per level
const LEVEL_OPTIONS: FilterOption<LevelFilter>[] = [
  { value: 'all', label: 'Tous les niveaux', shortLabel: 'Tous' },
  ...(Object.keys(LEVEL_LABELS) as Level[]).map((level) => ({
    value: level,
    label: LEVEL_LABELS[level],
  })),
]

// "Tous" first, then one choice per theme
const THEME_OPTIONS: FilterOption<ThemeFilter>[] = [
  { value: 'all', label: 'Toutes les thématiques', shortLabel: 'Toutes' },
  ...(Object.keys(THEME_LABELS) as Theme[]).map((theme) => ({
    value: theme,
    label: THEME_LABELS[theme],
  })),
]

const PAGE_SIZE = 12

// Pause in typing (ms) before the search is sent to the API
const SEARCH_DELAY = 300

export function CatalogPage() {
  // Search and filters, sent to the API
  const [search, setSearch] = useState('')
  const [level, setLevel] = useState<LevelFilter>('all')
  const [theme, setTheme] = useState<ThemeFilter>('all')
  const [page, setPage] = useState(1)

  const debouncedSearch = useDebouncedValue(search.trim(), SEARCH_DELAY)

  const { data, isLoading, hasError } = useCatalogue({
    search: debouncedSearch,
    level: level === 'all' ? undefined : level,
    theme: theme === 'all' ? undefined : theme,
    page,
    limit: PAGE_SIZE,
  })
  const courses = data?.courses ?? []
  const total = data?.total ?? 0

  // a new search or filter starts again from the first page
  const changeSearch = (value: string) => {
    setSearch(value)
    setPage(1)
  }
  const changeLevel = (value: LevelFilter) => {
    setLevel(value)
    setPage(1)
  }
  const changeTheme = (value: ThemeFilter) => {
    setTheme(value)
    setPage(1)
  }

  return (
    <div>
      {/* Page header: title and introduction */}
      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-display-xl">Catalogue des cours</h1>
          <span className="inline-flex items-center rounded-xs bg-brand px-2 py-1 font-mono text-label font-semibold tracking-wide text-on-brand uppercase">
            3 niveaux
          </span>
        </div>

        <p className="max-w-form text-body-lg text-ink-muted">
          Des bases de l'informatique jusqu'au code avancé. Chaque cours est découpé en modules,
          chaque module en leçons, et un quiz valide vos acquis à la fin de chaque module.
        </p>
      </header>

      {/* All courses: title, count, search and filters */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <h2 className="text-title-lg">Tous les cours</h2>
            <span className="text-body text-ink-muted">{total} cours</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="w-full sm:w-80">
              <Search_Bar
                placeholder="Rechercher un cours"
                aria-label="Rechercher un cours"
                value={search}
                onChange={(event) => changeSearch(event.target.value)}
              />
            </div>
            <Filter_Select label="Niveau" options={LEVEL_OPTIONS} value={level} onChange={changeLevel} align="right" />
            <Filter_Select label="Thématique" options={THEME_OPTIONS} value={theme} onChange={changeTheme} align="right" />
          </div>
        </div>

        {/* Course cards: 1 column on mobile, 2 on tablet, 3 on desktop */}
        {hasError ? (
          <p role="alert" className="mt-8 rounded-2xl border border-dashed border-line-dashed p-10 text-center text-body text-ink-muted">
            Impossible de charger le catalogue. Réessayez dans quelques instants.
          </p>
        ) : courses.length > 0 ? (
          <>
            <ul
              aria-busy={isLoading}
              className={`mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${isLoading ? 'opacity-60' : ''}`}
            >
              {courses.map((course) => (
                <li key={course.id} className="flex">
                  <Course_Card
                    title={course.title}
                    description={course.description}
                    level={course.level}
                    category={THEME_LABELS[course.theme]}
                    moduleCount={course.moduleCount}
                    lessonCount={course.lessonCount}
                    hours={Math.round(course.totalMinutes / 60)}
                    imageUrl={course.imageUrl ?? undefined}
                    // TODO: use the learner's enrollment once the API exposes it
                    status="not_enrolled"
                    className="flex-1"
                  />
                </li>
              ))}
            </ul>

            {total > PAGE_SIZE && (
              <Pagination
                totalItems={total}
                pageSize={PAGE_SIZE}
                page={page}
                onPageChange={setPage}
                itemLabel="cours"
                className="mt-8"
              />
            )}
          </>
        ) : isLoading ? (
          <p className="mt-8 p-10 text-center text-body text-ink-muted">Chargement des cours…</p>
        ) : (
          <p className="mt-8 rounded-2xl border border-dashed border-line-dashed p-10 text-center text-body text-ink-muted">
            Aucun cours ne correspond à votre recherche.
          </p>
        )}
      </section>
    </div>
  )
}
