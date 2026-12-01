import { useId } from 'react'
import { Text_Button } from './Text_Button'

export type InfoItem = {
  // Row title
  label: string
  // Value in gray below the title
  value: string
  // Action on the right (without onAction, no button)
  onAction?: () => void
  // Button text (defaults to "Modifier")
  actionLabel?: string
}

type InfoSectionProps = {
  // Gray title above the card
  title: string
  // Card rows: one array item = one row
  items: InfoItem[]
  className?: string
}

// Settings section: a title then a card with one row per piece of information
export function Info_Section({ title, items, className = '' }: InfoSectionProps) {
  const titleId = useId()

  return (
    <section aria-labelledby={titleId} className={`flex flex-col gap-3 ${className}`}>
      <h2 id={titleId} className="text-body-sm font-medium text-ink-subtle">
        {title}
      </h2>

      <ul className="divide-y divide-line rounded-2xl border border-line bg-surface">
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-4 px-5 py-4">
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="text-body-strong text-ink">{item.label}</span>
              <span className="truncate text-body-sm text-ink-subtle">{item.value}</span>
            </div>

            {item.onAction && (
              <Text_Button
                onClick={item.onAction}
                aria-label={`${item.actionLabel ?? 'Modifier'} : ${item.label}`}
              >
                {item.actionLabel ?? 'Modifier'}
              </Text_Button>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
