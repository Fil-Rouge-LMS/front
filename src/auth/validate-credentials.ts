export type CredentialErrors = {
  email?: string
  password?: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim())
}

export function validateCredentials(
  email: string,
  password: string,
): CredentialErrors {
  const errors: CredentialErrors = {}
  if (!isValidEmail(email)) {
    errors.email = 'Saisissez une adresse e-mail valide.'
  }
  if (!password) {
    errors.password = 'Saisissez votre mot de passe.'
  }
  return errors
}
