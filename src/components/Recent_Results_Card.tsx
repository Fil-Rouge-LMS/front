import { useId } from 'react'
import { Completion_Badge } from './Completion_Badge'

// Minimum score (in %) for a quiz to count as passed
const PASSING_SCORE = 75

export type QuizResult = {
  // e.g. "Git · quiz du module 2"
  title: string
  // Score in %
  score: number
}

type RecentResultsCardProps = {
  // One array item = one row, as many as needed
  results: QuizResult[]
  className?: string
}

// Card listing the latest quiz results: title, score and passed / to retake badge
export function Recent_Results_Card({ results, className = '' }: RecentResultsCardProps) {
  const titleId = useId()

  return (
    <section
      aria-labelledby={titleId}
      className={`flex flex-col rounded-3xl border border-line bg-surface p-6 ${className}`}
    >
      <h2 id={titleId} className="border-b border-line pb-3 text-headline text-ink">
        Derniers résultats
      </h2>

      {results.length === 0 && (
        <p className="pt-4 text-body text-ink-muted">Aucun résultat pour le moment.</p>
      )}

      <ul className="divide-y divide-line">
        {results.map((result, index) => {
          const score = Math.round(Math.min(100, Math.max(0, result.score)))
          const isPassed = score >= PASSING_SCORE

          return (
            <li key={`${result.title}-${index}`} className="flex items-center gap-4 py-4">
              <span className="min-w-0 flex-1 text-body-strong text-ink">{result.title}</span>
              <span className="shrink-0 text-body-strong font-semibold text-ink tabular-nums">
                {score} %
              </span>
              <Completion_Badge
                status={isPassed ? 'completed' : 'not_validated'}
                className="shrink-0 px-3 py-1 text-body-sm"
              >
                {isPassed ? 'Réussi' : 'À repasser'}
              </Completion_Badge>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
