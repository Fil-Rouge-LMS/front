import { useState } from 'react'
import { Input, type InputProps } from './Input'

type EmailInputProps = Omit<InputProps, 'type'>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const EMAIL_ERROR = 'Saisissez une adresse e-mail valide.'

// Champ e-mail : l'adresse est vérifiée quand on quitte le champ,
// puis à chaque frappe tant que l'erreur est affichée
export function Email_Input({ error, onBlur, onChange, ...props }: EmailInputProps) {
  const [localError, setLocalError] = useState<string>()

  const validate = (value: string) => {
    setLocalError(value === '' || EMAIL_PATTERN.test(value) ? undefined : EMAIL_ERROR)
  }

  return (
    <Input
      type="email"
      autoComplete="email"
      {...props}
      // Une erreur passée par le parent (ex. renvoyée par le serveur) est prioritaire
      error={error ?? localError}
      onBlur={(event) => {
        validate(event.target.value)
        onBlur?.(event)
      }}
      onChange={(event) => {
        if (localError) validate(event.target.value)
        onChange?.(event)
      }}
    />
  )
}
