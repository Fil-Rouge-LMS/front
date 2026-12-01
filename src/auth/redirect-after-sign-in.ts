export const DEFAULT_PATH_AFTER_SIGN_IN = '/tableau-de-bord'

// ProtectedRoute stores the page that was asked for in the router state
// ({ from: location }). Only an internal path is kept.
export function redirectPathAfterSignIn(state: unknown): string {
  const from = (state as { from?: { pathname?: unknown } } | null)?.from
  const pathname = from?.pathname
  if (
    typeof pathname === 'string' &&
    pathname.startsWith('/') &&
    !pathname.startsWith('//')
  ) {
    const { search, hash } = from as { search?: unknown; hash?: unknown }
    return (
      pathname +
      (typeof search === 'string' ? search : '') +
      (typeof hash === 'string' ? hash : '')
    )
  }
  return DEFAULT_PATH_AFTER_SIGN_IN
}
