import { useId, type InputHTMLAttributes, type ReactNode } from 'react'

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  error?: string
  rightSlot?: ReactNode
  leftSlot?: ReactNode
  inputSize?: InputSize
}

export type InputSize = 'lg' | 'sm'

const SIZE_CLASSES: Record<InputSize, string> = {
  lg: 'h-control-xl text-body-lg',
  sm: 'h-control-sm text-body',
}

const BASE_CLASSES =
  'w-full rounded-lg border bg-surface-subtle px-4 text-ink caret-ink outline-none transition placeholder:text-ink-subtle focus:bg-surface disabled:cursor-not-allowed disabled:text-ink-disabled disabled:placeholder:text-ink-disabled'

const NORMAL_CLASSES = 'border-transparent focus:border-brand focus:shadow-focus-ring'
const ERROR_CLASSES = 'border-danger'

// bordure rouge et message sous le champ en cas d'erreur
export function Input({
  type = 'text',
  className = '',
  error,
  rightSlot,
  leftSlot,
  inputSize = 'lg',
  id,
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const errorId = `${inputId}-error`

  return (
    <div className="w-full">
      <div className="relative">
        <input
          id={inputId}
          type={type}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`${BASE_CLASSES} ${SIZE_CLASSES[inputSize]} ${error ? ERROR_CLASSES : NORMAL_CLASSES} ${leftSlot ? 'pl-11' : ''} ${className}`}
          {...props}
        />

        {leftSlot && (
          <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-ink-subtle">
            {leftSlot}
          </div>
        )}

        {rightSlot && (
          <div className="absolute inset-y-0 right-4 flex items-center">{rightSlot}</div>
        )}
      </div>

      {error && (
        <p id={errorId} className="mt-2 text-body-sm text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
