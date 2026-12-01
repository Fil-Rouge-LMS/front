import { useId, type TextareaHTMLAttributes } from 'react'

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  // Message d'erreur affiché sous le champ
  error?: string
}

const BASE_CLASSES =
  'block min-h-24 w-full resize-y rounded-lg border bg-surface-subtle px-4 py-3 text-body-lg text-ink caret-ink outline-none transition placeholder:text-ink-subtle focus:bg-surface disabled:cursor-not-allowed disabled:text-ink-disabled disabled:placeholder:text-ink-disabled'

const NORMAL_CLASSES = 'border-transparent focus:border-brand focus:shadow-focus-ring'
const ERROR_CLASSES = 'border-danger'

// Zone de texte sur plusieurs lignes, redimensionnable en hauteur
export function Textarea({ className = '', error, id, rows = 3, ...props }: TextareaProps) {
  const generatedId = useId()
  const textareaId = id ?? generatedId
  const errorId = `${textareaId}-error`

  return (
    <div className="w-full">
      <textarea
        id={textareaId}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`${BASE_CLASSES} ${error ? ERROR_CLASSES : NORMAL_CLASSES} ${className}`}
        {...props}
      />

      {error && (
        <p id={errorId} className="mt-2 text-body-sm text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
