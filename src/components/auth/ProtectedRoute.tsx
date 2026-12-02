import { Navigate, Outlet, useLocation } from 'react-router'
import { useSession } from '../../hooks/useSession'

export function ProtectedRoute() {
  const { status, loginPath } = useSession()
  const location = useLocation()

  if (status === 'loading') {
    return (
      <p role="status" className="p-6 text-center text-ink-muted">
        Chargement…
      </p>
    )
  }
  if (status === 'error') {
    return (
      <p role="alert" className="p-6 text-center text-danger">
        Le service est indisponible pour le moment. Réessayez plus tard.
      </p>
    )
  }
  if (status === 'anonymous') {
    // the login page brings the user back here once signed in
    return <Navigate to={loginPath} replace state={{ from: location }} />
  }
  return <Outlet />
}
