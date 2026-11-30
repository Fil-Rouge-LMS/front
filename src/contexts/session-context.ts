import { createContext } from 'react'
import type { CurrentUser, SignInResult, SignUpResult } from '../api/auth.api'

export type SessionStatus = 'loading' | 'authenticated' | 'anonymous' | 'error'

export type SessionContextValue = {
  status: SessionStatus
  user: CurrentUser | null
  // where to go without a session: the login page of the last signed-out user
  loginPath: string
  signIn: (email: string, password: string) => Promise<SignInResult>
  signUp: (
    firstName: string,
    lastName: string,
    email: string,
    password: string,
  ) => Promise<SignUpResult>
  signOut: () => Promise<void>
}

export const SessionContext = createContext<SessionContextValue | null>(null)
