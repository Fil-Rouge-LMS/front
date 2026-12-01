import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import * as authApi from '../api/auth.api'
import { apiClient } from '../api/client'
import { LOGIN_PATHS, loginPathForRoles } from '../auth/roles'
import {
  SessionContext,
  type SessionContextValue,
  type SessionStatus,
} from './session-context'

export function SessionProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<SessionStatus>('loading')
  const [user, setUser] = useState<authApi.CurrentUser | null>(null)
  const [loginPath, setLoginPath] = useState(LOGIN_PATHS.STUDENT)

  useEffect(() => {
    let isCancelled = false

    authApi.fetchCurrentUser().then(
      (currentUser) => {
        if (isCancelled) return
        setUser(currentUser)
        setStatus(currentUser ? 'authenticated' : 'anonymous')
      },
      () => {
        if (!isCancelled) setStatus('error')
      },
    )

    return () => {
      isCancelled = true
    }
  }, [])

  // A session that expires while the app is open: the next API call answers
  // 401, and ProtectedRoute then sends the user back to a login page.
  useEffect(() => {
    const interceptor = apiClient.interceptors.response.use(
      undefined,
      (error: unknown) => {
        if (authApi.isSessionLostError(error)) {
          setUser(null)
          setStatus('anonymous')
        }
        return Promise.reject(error)
      },
    )
    return () => apiClient.interceptors.response.eject(interceptor)
  }, [])

  // Called once the API has opened a session. If the user cannot be loaded,
  // the session is closed again: the form then reports a failure that matches
  // the real state.
  const loadSignedInUser = useCallback(async () => {
    try {
      const currentUser = await authApi.fetchCurrentUser()
      if (currentUser) {
        setUser(currentUser)
        setStatus('authenticated')
        return 'success' as const
      }
    } catch {
      // handled below
    }
    await authApi.signOut().catch(() => undefined)
    return 'unavailable' as const
  }, [])

  const value = useMemo<SessionContextValue>(
    () => ({
      status,
      user,
      loginPath,
      signIn: async (email, password) => {
        const result = await authApi.signIn(email, password)
        return result === 'success' ? loadSignedInUser() : result
      },
      signUp: async (firstName, lastName, email, password) => {
        const result = await authApi.signUp(
          firstName,
          lastName,
          email,
          password,
        )
        return result === 'success' ? loadSignedInUser() : result
      },
      signOut: async () => {
        await authApi.signOut()
        setLoginPath(loginPathForRoles(user?.roles ?? []))
        setUser(null)
        setStatus('anonymous')
      },
    }),
    [status, user, loginPath, loadSignedInUser],
  )

  return (
    <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
  )
}
