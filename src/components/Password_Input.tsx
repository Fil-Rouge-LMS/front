import { useState } from 'react'
import { Input, type InputProps } from './Input'

type PasswordInputProps = Omit<InputProps, 'type' | 'rightSlot'>

export function Password_Input({ className = '', disabled, ...props }: PasswordInputProps) {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <Input
      type={isVisible ? 'text' : 'password'}
      autoComplete="current-password"
      disabled={disabled}
      className={`pr-24 ${className}`}
      {...props}
      rightSlot={
        <button
          type="button"
          onClick={() => setIsVisible((visible) => !visible)}
          disabled={disabled}
          aria-pressed={isVisible}
          aria-label={isVisible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
          className="cursor-pointer border-0 bg-transparent text-body-sm font-medium text-ink-subtle transition-colors hover:text-ink-muted disabled:cursor-not-allowed disabled:text-ink-disabled"
        >
          {isVisible ? 'Masquer' : 'Afficher'}
        </button>
      }
    />
  )
}
