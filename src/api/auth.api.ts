import { isAxiosError } from 'axios'
import type { Role } from '../auth/roles'
import { apiClient } from './client'

export type CurrentUser = {
  id: string
  name: string
  firstName: string
  lastName: string
  email: string
  image: string | null
  roles: Role[]
  // the account still has a temporary password: the API refuses every other
  // route until it is changed
  mustUpdatePassword: boolean
}

export type SignInResult =
  | 'success'
  | 'invalid-credentials'
  | 'too-many-requests'
  | 'unavailable'

export type SignUpResult =
  | 'success'
  | 'email-taken'
  | 'invalid'
  | 'too-many-requests'
  | 'unavailable'

function httpStatus(error: unknown): number | undefined {
  return isAxiosError(error) ? error.response?.status : undefined
}

// A 401 on an application route means the session has ended (expired or
// revoked). The Better Auth routes are left out: a 401 there is a wrong
// password, not a lost session.
export function isSessionLostError(error: unknown): boolean {
  return (
    isAxiosError(error) &&
    error.response?.status === 401 &&
    !error.config?.url?.startsWith('/auth/')
  )
}

export async function signIn(
  email: string,
  password: string,
): Promise<SignInResult> {
  try {
    await apiClient.post('/auth/sign-in/email', { email, password })
    return 'success'
  } catch (error) {
    const status = httpStatus(error)
    if (status === 400 || status === 401) return 'invalid-credentials'
    if (status === 429) return 'too-many-requests'
    return 'unavailable'
  }
}

export async function signUp(
  firstName: string,
  lastName: string,
  email: string,
  password: string,
): Promise<SignUpResult> {
  try {
    // the API rebuilds `name` from the first and last names; Better Auth
    // still requires the field
    await apiClient.post('/auth/sign-up/email', {
      name: `${firstName} ${lastName}`,
      firstName,
      lastName,
      email,
      password,
    })
    return 'success'
  } catch (error) {
    const status = httpStatus(error)
    if (status === 422) return 'email-taken'
    if (status === 400) return 'invalid'
    if (status === 429) return 'too-many-requests'
    return 'unavailable'
  }
}

export async function signOut(): Promise<void> {
  await apiClient.post('/auth/sign-out', {})
}

// Returns null when nobody is signed in. Any other failure is thrown: it does
// not tell whether a session exists.
export async function fetchCurrentUser(): Promise<CurrentUser | null> {
  try {
    const { data } = await apiClient.get<{ data: CurrentUser }>('/users/me')
    return data.data
  } catch (error) {
    if (httpStatus(error) === 401) return null
    throw error
  }
}
