import { Level_Badge } from './Level_Badge'
import { Category_Badge } from './Category_Badge'
import { Progress_Bar } from './Progress_Bar'
import { Primary_Button } from './Primary_Button'
import type { Level } from '../utils/levels'
// import { Play } from '../icon/Play'

type CourseBannerProps = {
  title: string
  // Text below the title
  description: string
  level: Level
  // Course type ("Web")
  category: string
  // Course image (optional: without it, a gray background)
  imageUrl?: string
  moduleCount: number
  lessonCount: number
  quizCount: number
  hours: number
  // Course to complete first (without it, no "Prérequis" line)
  prerequisite?: { title: string; href: string }
  // Progress percentage
  progress: number
  completedLessons: number
  passedQuizzes: number
  actionLabel: string
  onAction?: () => void
  className?: string
}

export function Course_Banner({
  title,
  description,
  level,
  category,
  imageUrl,
  moduleCount,
  lessonCount,
  quizCount,
  hours,
  prerequisite,
  progress,
  completedLessons,
  passedQuizzes,
  actionLabel,
  onAction,
  className = '',
}: CourseBannerProps) {
  const percent = Math.round(Math.min(100, Math.max(0, progress)))

  // Number in bold, then the word
  const details = [
    { value: moduleCount, label: moduleCount > 1 ? 'modules' : 'module' },
    { value: lessonCount, label: lessonCount > 1 ? 'leçons' : 'leçon' },
    { value: quizCount, label: 'quiz QCM' },
  ]

  return (
    <section
      className={`flex flex-col gap-8 rounded-3xl border border-line bg-surface p-8 lg:flex-row ${className}`}
    >
      {/* Image */}
      <div className="aspect-[4/3] w-full shrink-0 overflow-hidden rounded-2xl border border-line bg-surface-subtle lg:w-72">
        {imageUrl ? (
          <img src={imageUrl} alt="" className="size-full object-cover" />
        ) : (
          <div className="flex size-full items-center justify-center text-ink-subtle">
            {/* <Image /> */}
          </div>
        )}
      </div>

      {/* Badges, title, description, details, prerequisite */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-2">
          <Level_Badge level={level} className="px-3 py-1 text-body-sm" />
          <Category_Badge className="px-3 py-1 text-body-sm">{category}</Category_Badge>
        </div>

        <h1 className="mt-4 text-display-xl text-ink">{title}</h1>
        <p className="mt-3 text-body-lg text-ink-muted">{description}</p>

        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-body text-ink-secondary">
          {details.map((detail) => (
            <li key={detail.label}>
              <strong className="font-semibold text-ink">{detail.value}</strong> {detail.label}
            </li>
          ))}
          <li>
            Environ <strong className="font-semibold text-ink">{hours} h</strong>
          </li>
        </ul>

        {prerequisite && (
          <p className="mt-auto pt-6 text-body text-ink-secondary">
            Prérequis :{' '}
            <a
              href={prerequisite.href}
              className="text-brand underline underline-offset-2 hover:text-brand-hover"
            >
              {prerequisite.title}
            </a>
          </p>
        )}
      </div>

      {/* Progress and button */}
      <div className="flex shrink-0 flex-col border-line lg:w-72 lg:border-l lg:pl-8">
        <span className="text-body text-ink-muted">Votre progression</span>
        <span className="mt-2 text-display text-ink">{percent} %</span>
        <Progress_Bar
          value={percent}
          thickness="thick"
          aria-label="Votre progression"
          className="mt-3"
        />
        <span className="mt-3 text-body-sm text-ink-muted">
          {completedLessons} {completedLessons > 1 ? 'leçons' : 'leçon'} sur {lessonCount} ·{' '}
          {passedQuizzes} quiz {passedQuizzes > 1 ? 'réussis' : 'réussi'} sur {quizCount}
        </span>

        <Primary_Button
          onClick={onAction}
          // iconLeft={<Play />}
          className="mt-6 py-3 text-body-strong lg:mt-auto"
        >
          {actionLabel}
        </Primary_Button>
      </div>
    </section>
  )
}
