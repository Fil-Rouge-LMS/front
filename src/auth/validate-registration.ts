import { isValidEmail } from './validate-credentials'

export type RegistrationValues = {
  firstName: string
  lastName: string
  email: string
  password: string
}

export type RegistrationErrors = Partial<
  Record<keyof RegistrationValues, string>
>

// Same limits as the Better Auth defaults on the API.
export const MIN_PASSWORD_LENGTH = 8
export const MAX_PASSWORD_LENGTH = 128

// Field order of the form: the first field in error gets the focus.
export const REGISTRATION_FIELDS: (keyof RegistrationValues)[] = [
  'firstName',
  'lastName',
  'email',
  'password',
]

export function validateRegistration({
  firstName,
  lastName,
  email,
  password,
}: RegistrationValues): RegistrationErrors {
  const errors: RegistrationErrors = {}
  if (!firstName.trim()) {
    errors.firstName = 'Renseignez votre prénom.'
  }
  if (!lastName.trim()) {
    errors.lastName = 'Renseignez votre nom.'
  }
  if (!isValidEmail(email)) {
    errors.email = 'Saisissez une adresse e-mail valide.'
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Choisissez un mot de passe de ${MIN_PASSWORD_LENGTH} caractères minimum.`
  } else if (password.length > MAX_PASSWORD_LENGTH) {
    errors.password = `Le mot de passe ne doit pas dépasser ${MAX_PASSWORD_LENGTH} caractères.`
  }
  return errors
}
