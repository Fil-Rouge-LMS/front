import { useId, type ReactNode } from 'react'
import { Required_Badge } from './Required_Badge'
import { Optional_Badge } from './Optional_Badge'
// import { Retry } from '../icon/Retry'

// Minimum quiz score (in %) to unlock the next module
const PASSING_SCORE = 60

type UnlockRulesCardProps = {
  className?: string
}

// Badge on the left, explanation on the right
function Rule({ badge, children }: { badge: ReactNode; children: ReactNode }) {
  return (
    <li className="flex items-start gap-4">
      <span className="shrink-0">{badge}</span>
      <p className="text-body text-ink-secondary">{children}</p>
    </li>
  )
}

// Side card explaining how modules unlock: required vs optional quiz,
// then what to do below the passing score
export function Unlock_Rules_Card({ className = '' }: UnlockRulesCardProps) {
  const titleId = useId()

  return (
    <section
      aria-labelledby={titleId}
      className={`flex flex-col gap-5 rounded-3xl border border-line bg-surface p-6 ${className}`}
    >
      <h2 id={titleId} className="text-headline text-ink">
        Comment les modules se débloquent
      </h2>

      <ul className="flex flex-col gap-5">
        <Rule badge={<Required_Badge variant="outline" />}>
          Réussissez le quiz avec au moins{' '}
          <strong className="font-semibold text-ink">{PASSING_SCORE} %</strong> pour accéder au
          module suivant.
        </Rule>
        <Rule badge={<Optional_Badge />}>
          Le quiz est conseillé, mais il ne bloque pas la suite du parcours.
        </Rule>
      </ul>

      <div className="flex items-start gap-3 border-t border-line pt-5">
        <span
          aria-hidden="true"
          className="flex size-7 shrink-0 items-center justify-center rounded-xs bg-danger-soft text-danger"
        >
          {/* <Retry /> */}
        </span>
        <p className="text-body text-ink-secondary">
          Sous {PASSING_SCORE} %, revoyez la leçon conseillée puis retentez le quiz. Tentatives
          illimitées.
        </p>
      </div>
    </section>
  )
}
