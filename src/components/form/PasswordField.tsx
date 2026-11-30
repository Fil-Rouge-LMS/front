import { useId, useState } from 'react'
import { FIELD_CLASSES, fieldBorder } from './field-classes'

type PasswordFieldProps = {
  autoComplete: 'current-password' | 'new-password'
  value: string
  onChange: (value: string) => void
  disabled: boolean
  invalid: boolean
  // ids of the hint and error texts that describe the field
  describedBy?: string
  // set it to focus the field from the form; generated otherwise
  id?: string
}

export function PasswordField({
  autoComplete,
  value,
  onChange,
  disabled,
  invalid,
  describedBy,
  id,
}: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false)
  // unique per field: a page can hold several (new password + confirmation)
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div className="relative">
      <label htmlFor={inputId} className="sr-only">
        Mot de passe
      </label>
      <input
        id={inputId}
        type={isVisible ? 'text' : 'password'}
        autoComplete={autoComplete}
        placeholder="Mot de passe"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        aria-invalid={invalid}
        aria-describedby={describedBy || undefined}
        className={`${FIELD_CLASSES} pr-[92px] ${fieldBorder(invalid)}`}
      />
      <button
        type="button"
        onClick={() => setIsVisible(!isVisible)}
        aria-label={
          isVisible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'
        }
        className="absolute top-1/2 right-1.5 min-h-10 -translate-y-1/2 cursor-pointer rounded-lg px-2.5 text-[13px] font-medium text-ink-muted hover:text-ink"
      >
        {isVisible ? 'Masquer' : 'Afficher'}
      </button>
    </div>
  )
}
