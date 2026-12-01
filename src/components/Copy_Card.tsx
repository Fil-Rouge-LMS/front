import { useEffect, useRef, useState } from 'react'
import { Text_Button } from './Text_Button'

type CopyCardProps = {
  // Titre de la carte (ex. « Lien d'inscription »)
  label: string
  // Texte affiché en gris (ex. « ecole.octet.app »)
  value: string
  // Texte réellement copié, si différent de celui affiché (ex. « https://ecole.octet.app/inscription »)
  copyValue?: string
  className?: string
}

// Durée pendant laquelle « Copié » reste affiché
const COPIED_DURATION_MS = 2000

// Carte avec un titre, une valeur et un bouton « Copier » qui copie la valeur dans le presse-papiers
export function Copy_Card({ label, value, copyValue, className = '' }: CopyCardProps) {
  const [isCopied, setIsCopied] = useState(false)
  const timeoutRef = useRef<number | undefined>(undefined)

  // On annule le minuteur si la carte disparaît avant la fin
  useEffect(() => () => window.clearTimeout(timeoutRef.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(copyValue ?? value)
      setIsCopied(true)
      window.clearTimeout(timeoutRef.current)
      timeoutRef.current = window.setTimeout(() => setIsCopied(false), COPIED_DURATION_MS)
    } catch (error) {
      // Le navigateur peut refuser l'accès au presse-papiers (page non sécurisée, permission refusée)
      console.error('Impossible de copier :', error)
    }
  }

  return (
    <div
      className={`flex items-center gap-4 rounded-2xl border border-line bg-surface px-5 py-4 ${className}`}
    >
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="text-body-strong text-ink">{label}</span>
        <span className="truncate text-body-sm text-ink-subtle">{value}</span>
      </div>

      <Text_Button onClick={copy} aria-label={`Copier : ${label}`}>
        {isCopied ? 'Copié' : 'Copier'}
      </Text_Button>

      {/* Annonce « copié » aux lecteurs d'écran */}
      <span role="status" className="sr-only">
        {isCopied ? `${label} copié` : ''}
      </span>
    </div>
  )
}
