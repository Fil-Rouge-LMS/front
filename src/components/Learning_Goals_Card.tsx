import { useId } from 'react'

type LearningGoalsCardProps = {
  // One array item = one arrow line, as many as needed
  goals: string[]
  className?: string
}

// Side card listing what the learner will know at the end of the course
export function Learning_Goals_Card({ goals, className = '' }: LearningGoalsCardProps) {
  const titleId = useId()

  return (
    <section
      aria-labelledby={titleId}
      className={`flex flex-col gap-4 rounded-3xl border border-line bg-surface p-6 ${className}`}
    >
      <h2 id={titleId} className="text-headline text-ink">
        À la fin du cours, vous saurez
      </h2>

      <ul className="flex flex-col gap-3">
        {goals.map((goal) => (
          <li key={goal} className="flex items-start gap-3 text-body text-ink-secondary">
            <span aria-hidden="true" className="shrink-0 font-semibold text-brand">
              →
            </span>
            {goal}
          </li>
        ))}
      </ul>
    </section>
  )
}
