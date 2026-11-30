import { useId, useState, type FormEvent } from 'react'
import type { SignUpResult } from '../../api/auth.api'
import {
  MIN_PASSWORD_LENGTH,
  REGISTRATION_FIELDS,
  validateRegistration,
  type RegistrationValues,
} from '../../auth/validate-registration'
import { useSession } from '../../hooks/useSession'
import { FIELD_CLASSES, fieldBorder } from '../form/field-classes'
import { PasswordField } from '../form/PasswordField'

const SIGN_UP_ERRORS: Record<Exclude<SignUpResult, 'success'>, string> = {
  'email-taken': 'Un compte existe déjà avec cette adresse e-mail.',
  invalid: 'Vérifiez les informations saisies.',
  'too-many-requests': 'Trop de tentatives. Réessayez dans quelques instants.',
  unavailable: 'Création du compte impossible pour le moment. Réessayez plus tard.',
}

const EMPTY_VALUES: RegistrationValues = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
}

const ERROR_CLASSES = 'pl-1 text-[13px] text-danger'

// Every field is shown from the start. Errors appear after the first submit,
// under their field, and are updated while the user corrects them.
export function RegisterForm() {
  const { signUp } = useSession()
  const [values, setValues] = useState(EMPTY_VALUES)
  const [hasSubmitted, setHasSubmitted] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const id = useId()
  const fieldId = (field: keyof RegistrationValues) => `${id}-${field}`
  const errorId = (field: keyof RegistrationValues) => `${id}-${field}-error`
  const passwordHintId = `${id}-password-hint`

  const errors = hasSubmitted ? validateRegistration(values) : {}

  function update(field: keyof RegistrationValues) {
    return (value: string) =>
      setValues((previous) => ({ ...previous, [field]: value }))
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setHasSubmitted(true)
    setFormError(null)

    const submitErrors = validateRegistration(values)
    const firstInvalid = REGISTRATION_FIELDS.find(
      (field) => submitErrors[field],
    )
    if (firstInvalid) {
      // the error text is read out through aria-describedby on focus
      document.getElementById(fieldId(firstInvalid))?.focus()
      return
    }

    setIsSubmitting(true)
    const result = await signUp(
      values.firstName.trim(),
      values.lastName.trim(),
      values.email.trim(),
      values.password,
    )
    // On success the page redirects: this form is about to disappear.
    if (result !== 'success') {
      setFormError(SIGN_UP_ERRORS[result])
      setIsSubmitting(false)
    }
  }

  function textField(
    field: 'firstName' | 'lastName' | 'email',
    label: string,
    type: 'text' | 'email',
    autoComplete: string,
  ) {
    const error = errors[field]
    return (
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <label htmlFor={fieldId(field)} className="sr-only">
          {label}
        </label>
        <input
          id={fieldId(field)}
          type={type}
          autoComplete={autoComplete}
          placeholder={label}
          value={values[field]}
          onChange={(event) => update(field)(event.target.value)}
          disabled={isSubmitting}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId(field) : undefined}
          className={`${FIELD_CLASSES} ${fieldBorder(Boolean(error))}`}
        />
        {error && (
          <span id={errorId(field)} className={ERROR_CLASSES}>
            {error}
          </span>
        )}
      </div>
    )
  }

  return (
    <form
      noValidate
      onSubmit={(event) => void handleSubmit(event)}
      className="flex w-full flex-col gap-[22px]"
    >
      <div className="flex flex-col gap-2.5 text-left">
        <div className="flex gap-2.5">
          {textField('firstName', 'Prénom', 'text', 'given-name')}
          {textField('lastName', 'Nom', 'text', 'family-name')}
        </div>

        {textField('email', 'Adresse e-mail', 'email', 'email')}

        <div className="flex flex-col gap-1.5">
          <PasswordField
            id={fieldId('password')}
            autoComplete="new-password"
            value={values.password}
            onChange={update('password')}
            disabled={isSubmitting}
            invalid={Boolean(errors.password)}
            describedBy={
              errors.password ? errorId('password') : passwordHintId
            }
          />
          {errors.password ? (
            <span id={errorId('password')} className={ERROR_CLASSES}>
              {errors.password}
            </span>
          ) : (
            <span id={passwordHintId} className="pl-1 text-[13px] text-ink-muted">
              {MIN_PASSWORD_LENGTH} caractères minimum.
            </span>
          )}
        </div>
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
        {isSubmitting ? 'Création en cours…' : 'Créer mon compte'}
      </button>
    </form>
  )
}
