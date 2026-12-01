import { useId } from 'react'
import { Text_Button } from './Text_Button'

export type InfoItem = {
  // Titre de la ligne (ex. « Nom »)
  label: string
  // Valeur en gris sous le titre (ex. « Nadia Benali »)
  value: string
  // Action à droite (facultatif : sans onAction, pas de bouton)
  onAction?: () => void
  // Texte du bouton (par défaut « Modifier »)
  actionLabel?: string
}

type InfoSectionProps = {
  // Titre gris au-dessus de la carte (ex. « Informations »)
  title: string
  // Lignes de la carte : un élément du tableau = une ligne
  items: InfoItem[]
  className?: string
}

// Section de paramètres : un titre puis une carte avec une ligne par information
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
