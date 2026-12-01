import { useEffect, useRef, useState } from 'react'
import { Text_Button } from './Text_Button'

type CopyCardProps = {
  // Card title
  label: string
  // Text displayed in gray
  value: string
  // Text actually copied, if different from the displayed one
  copyValue?: string
  className?: string
}

// How long "Copié" stays displayed
const COPIED_DURATION_MS = 2000

// Card with a title, a value and a copy button that copies the value to the clipboard
export function Copy_Card({ label, value, copyValue, className = '' }: CopyCardProps) {
  const [isCopied, setIsCopied] = useState(false)
  const timeoutRef = useRef<number | undefined>(undefined)

  // Clear the timer if the card unmounts before it ends
  useEffect(() => () => window.clearTimeout(timeoutRef.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(copyValue ?? value)
      setIsCopied(true)
      window.clearTimeout(timeoutRef.current)
      timeoutRef.current = window.setTimeout(() => setIsCopied(false), COPIED_DURATION_MS)
    } catch (error) {
      // The browser may deny clipboard access (insecure page, permission denied)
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

      {/* Announces the copy to screen readers */}
      <span role="status" className="sr-only">
        {isCopied ? `${label} copié` : ''}
      </span>
    </div>
  )
}
