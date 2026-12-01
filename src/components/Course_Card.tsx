import { Level_Badge } from './Level_Badge'
import { Category_Badge } from './Category_Badge'
import { Completion_Badge } from './Completion_Badge'
import { Progress_Bar } from './Progress_Bar'
import type { Level } from '../utils/levels'

export type CourseCardStatus = 'not_enrolled' | 'in_progress' | 'completed'

type CourseCardProps = {
  // Course type
  category: string
  level: Level
  title: string
  // Subtitle below the title
  description: string
  moduleCount: number
  lessonCount: number
  // Total duration in hours
  hours: number
  // Course image (optional: without it, a gray background with an icon)
  imageUrl?: string
  status: CourseCardStatus
  // Progress percentage, only used with status="in_progress"
  progress?: number
  // Click on the enroll button
  onEnroll?: () => void
  className?: string
}

// "1 module", "5 modules"
const plural = (count: number, word: string) => `${count} ${word}${count > 1 ? 's' : ''}`

// Course card: image with level and type, title, description, details, then the course status
export function Course_Card({
  category,
  level,
  title,
  description,
  imageUrl,
  status,
  progress = 0,
  onEnroll,
  className = '',
}: CourseCardProps) {
  // const details = [
  //   { icon: <Modules />, text: plural(moduleCount, 'module') },
  //   { icon: <Lesson />, text: plural(lessonCount, 'leçon') },
  //   { icon: <Clock />, text: `${hours} h` },
  // ]

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-2xl border border-line bg-surface ${className}`}
    >
      {/* Image with the level on the left and the type on the right */}
      <div className="relative aspect-video bg-linear-to-br from-surface-subtle to-line">
        {imageUrl ? (
          <img src={imageUrl} alt="" className="size-full object-cover" />
        ) : (
          <div className="flex size-full items-center justify-center text-ink">
            {/* <Image /> */}
          </div>
        )}

        <Level_Badge level={level} variant="white" className="absolute top-3 left-3" />
        <Category_Badge variant="white" className="absolute top-3 right-3">
          {category}
        </Category_Badge>
      </div>

      {/* Title, description and details */}
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="text-headline text-ink">{title}</h3>
        <p className="text-body text-ink-muted">{description}</p>

        <ul className="mt-2 flex flex-wrap gap-4 text-body-sm text-ink-subtle">
          {/* {details.map((detail) => (
            <li key={detail.text} className="flex items-center gap-1.5">
              {detail.icon}
              {detail.text}
            </li>
          ))} */}
        </ul>
      </div>

      {/* Card footer: depends on the course status */}
      <div className="border-t border-line">
        {status === 'not_enrolled' && (
          <button
            type="button"
            onClick={onEnroll}
            className="flex w-full cursor-pointer items-center justify-between px-5 py-4 text-body-strong font-semibold text-ink transition-colors outline-none hover:bg-surface-hover focus-visible:bg-surface-hover"
          >
            S’inscrire au cours
            {/* <ArrowRight /> */}
          </button>
        )}

        {status === 'in_progress' && (
          <div className="flex items-center gap-4 px-5 py-4">
            <Progress_Bar
              value={progress}
              thickness="thick"
              aria-label={`Progression : ${title}`}
              className="flex-1"
            />
            <span className="text-body-sm font-semibold whitespace-nowrap text-brand">
              {Math.round(progress)} % terminé
            </span>
          </div>
        )}

        {status === 'completed' && (
          <div className="px-5 py-4">
            <Completion_Badge status="completed">Cours terminé</Completion_Badge>
          </div>
        )}
      </div>
    </article>
  )
}
