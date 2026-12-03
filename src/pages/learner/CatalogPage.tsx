import { useState } from 'react'
import { Resume_Course_Banner, type ResumeStep } from '../../components/Resume_Course_Banner'
import { Search_Bar } from '../../components/Search_Bar'
import { Filter_Select, type FilterOption } from '../../components/Filter_Select'
import { Course_Card, type CourseCardStatus } from '../../components/Course_Card'
import { LEVEL_LABELS, type Level } from '../../utils/levels'

type LevelFilter = 'all' | Level
type TypeFilter = 'all' | 'developpement' | 'web' | 'donnees' | 'informatique' | 'outils'

// "Tous" first, then one choice per level
const LEVEL_OPTIONS: FilterOption<LevelFilter>[] = [
  { value: 'all', label: 'Tous les niveaux', shortLabel: 'Tous' },
  ...(Object.keys(LEVEL_LABELS) as Level[]).map((level) => ({
    value: level,
    label: LEVEL_LABELS[level],
  })),
]

// TODO: replace with the course types from the API
const TYPE_OPTIONS: FilterOption<TypeFilter>[] = [
  { value: 'all', label: 'Tous les types', shortLabel: 'Tous' },
  { value: 'developpement', label: 'Développement' },
  { value: 'web', label: 'Web' },
  { value: 'donnees', label: 'Données' },
  { value: 'informatique', label: 'Informatique' },
  { value: 'outils', label: 'Outils' },


]

type Course = {
  id: number
  title: string
  description: string
  level: Level
  type: Exclude<TypeFilter, 'all'>
  moduleCount: number
  lessonCount: number
  hours: number
  status: CourseCardStatus
  progress?: number
}

// TODO: replace with the courses from the API
const COURSES: Course[] = [
  { id: 1, title: 'Découvrir l’ordinateur', description: 'Comprendre le matériel, le système et les fichiers.', level: 'beginner', type: 'informatique', moduleCount: 4, lessonCount: 16, hours: 6, status: 'completed' },
  { id: 2, title: 'Premiers pas en programmation', description: 'Variables, conditions et boucles avec des exemples simples.', level: 'beginner', type: 'developpement', moduleCount: 5, lessonCount: 20, hours: 8, status: 'not_enrolled' },
  { id: 3, title: 'HTML et CSS', description: 'Construire et mettre en forme ses premières pages web.', level: 'beginner', type: 'web', moduleCount: 6, lessonCount: 24, hours: 10, status: 'in_progress', progress: 64 },
  { id: 4, title: 'JavaScript moderne', description: 'Fonctions, objets, tableaux et syntaxe ES2015+.', level: 'intermediate', type: 'developpement', moduleCount: 6, lessonCount: 28, hours: 12, status: 'in_progress', progress: 27 },
  { id: 5, title: 'Le web interactif', description: 'Manipuler le DOM et réagir aux actions de l’utilisateur.', level: 'intermediate', type: 'web', moduleCount: 5, lessonCount: 22, hours: 9, status: 'not_enrolled' },
  { id: 6, title: 'Git et GitHub', description: 'Versionner son code et travailler à plusieurs.', level: 'intermediate', type: 'outils', moduleCount: 4, lessonCount: 14, hours: 5, status: 'not_enrolled' },
  { id: 7, title: 'Bases de données SQL', description: 'Concevoir un schéma et écrire des requêtes.', level: 'intermediate', type: 'donnees', moduleCount: 5, lessonCount: 18, hours: 8, status: 'not_enrolled' },
  { id: 8, title: 'Algorithmique avancée', description: 'Complexité, récursivité et structures de données.', level: 'advanced', type: 'developpement', moduleCount: 6, lessonCount: 26, hours: 14, status: 'not_enrolled' },
  { id: 9, title: 'Applications React', description: 'Composants, état et routage pour des interfaces complètes.', level: 'advanced', type: 'web', moduleCount: 7, lessonCount: 30, hours: 15, status: 'not_enrolled' },
]

// Text shown on the card for a course type
const typeLabel = (type: TypeFilter) =>
  TYPE_OPTIONS.find((option) => option.value === type)?.label ?? ''

// TODO: replace with the learner's course in progress from the API
const RESUME_STEPS: ResumeStep[] = [
  {
    kind: 'current',
    title: 'Leçon 3 · Les fonctions fléchées',
    subtitle: 'Module 2 · Fonctions et portée · en cours',
  },
  { kind: 'lesson', number: 4, title: 'Leçon 4 · Portée et closures', subtitle: '12 min de lecture' },
  {
    kind: 'quiz',
    title: 'Quiz du module 2 · 5 questions',
    subtitle: '60 % requis pour débloquer le module suivant',
  },
]

export function CatalogPage() {
  // Search and filters, to be used to filter the course list
  const [search, setSearch] = useState('')
  const [level, setLevel] = useState<LevelFilter>('all')
  const [type, setType] = useState<TypeFilter>('all')

  // Courses matching the search and both filters
  const query = search.trim().toLowerCase()
  const filteredCourses = COURSES.filter(
    (course) =>
      (level === 'all' || course.level === level) &&
      (type === 'all' || course.type === type) &&
      course.title.toLowerCase().includes(query),
  )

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

      <Resume_Course_Banner
        courseTitle="JavaScript moderne"
        level="intermediate"
        progress={27}
        steps={RESUME_STEPS}
        className="mt-12"
      />

      {/* All courses: title, count, search and filters */}
      <section className="mt-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <h2 className="text-title-lg">Tous les cours</h2>
            <span className="text-body text-ink-muted">{filteredCourses.length} cours</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="w-full sm:w-80">
              <Search_Bar
                placeholder="Rechercher un cours"
                aria-label="Rechercher un cours"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
            <Filter_Select label="Niveau" options={LEVEL_OPTIONS} value={level} onChange={setLevel} align="right" />
            <Filter_Select label="Type" options={TYPE_OPTIONS} value={type} onChange={setType} align="right" />
          </div>
        </div>

        {/* Course cards: 1 column on mobile, 2 on tablet, 3 on desktop */}
        {filteredCourses.length > 0 ? (
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => (
              <li key={course.id} className="flex">
                <Course_Card
                  title={course.title}
                  description={course.description}
                  level={course.level}
                  category={typeLabel(course.type)}
                  moduleCount={course.moduleCount}
                  lessonCount={course.lessonCount}
                  hours={course.hours}
                  status={course.status}
                  progress={course.progress}
                  className="flex-1"
                />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-8 rounded-2xl border border-dashed border-line-dashed p-10 text-center text-body text-ink-muted">
            Aucun cours ne correspond à votre recherche.
          </p>
        )}
      </section>
    </div>
  )
}
