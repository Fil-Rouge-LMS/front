import { useId, useState, type FormEvent } from 'react'
import type { SignInResult } from '../../api/auth.api'
import {
  validateCredentials,
  type CredentialErrors,
} from '../../auth/validate-credentials'
import { useSession } from '../../hooks/useSession'
import { FIELD_CLASSES, fieldBorder } from '../form/field-classes'
import { PasswordField } from '../form/PasswordField'

const SIGN_IN_ERRORS: Record<Exclude<SignInResult, 'success'>, string> = {
  'invalid-credentials': 'Adresse e-mail ou mot de passe incorrect.',
  'too-many-requests':
    'Trop de tentatives. Réessayez dans quelques instants.',
  unavailable: 'Connexion impossible pour le moment. Réessayez plus tard.',
}

export function LoginForm() {
  const { signIn } = useSession()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState<CredentialErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const id = useId()
  const emailId = `${id}-email`
  const emailErrorId = `${id}-email-error`
  const passwordErrorId = `${id}-password-error`

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const errors = validateCredentials(email, password)
    setFieldErrors(errors)
    setFormError(null)
    if (errors.email || errors.password) return

    setIsSubmitting(true)
    const result = await signIn(email.trim(), password)
    // On success the page redirects: this form is about to disappear.
    if (result !== 'success') {
      setFormError(SIGN_IN_ERRORS[result])
      setIsSubmitting(false)
    }
  }

  return (
    <form
      noValidate
      onSubmit={(event) => void handleSubmit(event)}
      className="flex w-full flex-col gap-[22px]"
    >
      <div className="flex flex-col gap-2.5 text-left">
        <label htmlFor={emailId} className="sr-only">
          Adresse e-mail
        </label>
        <input
          id={emailId}
          type="email"
          autoComplete="username"
          placeholder="Adresse e-mail"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={isSubmitting}
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={fieldErrors.email ? emailErrorId : undefined}
          className={`${FIELD_CLASSES} ${fieldBorder(Boolean(fieldErrors.email))}`}
        />
        {fieldErrors.email && (
          <span id={emailErrorId} className="pl-1 text-[13px] text-danger">
            {fieldErrors.email}
          </span>
        )}

        <PasswordField
          autoComplete="current-password"
          value={password}
          onChange={setPassword}
          disabled={isSubmitting}
          invalid={Boolean(fieldErrors.password)}
          describedBy={fieldErrors.password ? passwordErrorId : undefined}
        />
        {fieldErrors.password && (
          <span id={passwordErrorId} className="pl-1 text-[13px] text-danger">
            {fieldErrors.password}
          </span>
        )}
      </div>

      {formError && (
        <p role="alert" className="text-sm text-danger">
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        className="flex min-h-[46px] cursor-pointer items-center justify-center gap-2.5 self-center rounded-full bg-brand px-8 font-semibold text-white hover:bg-brand-hover disabled:cursor-progress disabled:bg-[#4A47A8]"
      >
        {isSubmitting ? 'Connexion en cours…' : 'Se connecter'}
      </button>
    </form>
  )
}
