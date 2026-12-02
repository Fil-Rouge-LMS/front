import { useState } from 'react'
import { Input, type InputProps } from './Input'

type EmailInputProps = Omit<InputProps, 'type'>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const EMAIL_ERROR = 'Saisissez une adresse e-mail valide.'

// Email field: the address is validated on blur,
// then on every keystroke while the error is shown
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
      // An error passed by the parent (e.g. returned by the server) takes priority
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
