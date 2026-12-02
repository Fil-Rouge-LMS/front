type LearnerStatsProps = {
  // Number of courses the learner is enrolled in
  followedCourses: number
  completedCourses: number
  passedQuizzes: number
  className?: string
}

// Singular or plural word depending on the count
const word = (count: number, singular: string, plural: string) =>
  count > 1 ? plural : singular

// Row of 3 tiles: big number, label below
export function Learner_Stats({
  followedCourses,
  completedCourses,
  passedQuizzes,
  className = '',
}: LearnerStatsProps) {
  const stats = [
    { value: followedCourses, label: `cours ${word(followedCourses, 'suivi', 'suivis')}` },
    { value: completedCourses, label: `cours ${word(completedCourses, 'terminé', 'terminés')}` },
    { value: passedQuizzes, label: `quiz ${word(passedQuizzes, 'réussi', 'réussis')}` },
  ]

  return (
    <dl className={`grid grid-cols-3 gap-3 ${className}`}>
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex flex-col gap-2 rounded-3xl border border-line bg-surface p-5"
        >
          <dt className="order-2 text-body text-ink-muted">{stat.label}</dt>
          <dd className="order-1 text-display text-ink tabular-nums">{stat.value}</dd>
        </div>
      ))}
    </dl>
  )
}
