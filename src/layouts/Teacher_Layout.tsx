import { Navigate, NavLink, Outlet } from 'react-router'
import { roleLabel } from '../auth/roles'
import { Avatar } from '../components/Avatar'
import { OctetLogo } from '../components/brand/OctetLogo'
import { useSession } from '../hooks/useSession'
import { useToast } from '../hooks/useToast'

// Teacher space: sidebar on the left, active page on the right.
// Always rendered inside ProtectedRoute, so a user is signed in.
export function Teacher_Layout() {
  const { user, signOut } = useSession()
  const showToast = useToast()

  if (!user) return null
  // a student has nothing to manage: back to the learner space
  if (!user.roles.includes('TEACHER') && !user.roles.includes('ADMIN')) {
    return <Navigate to="/tableau-de-bord" replace />
  }
  const role = user.roles.includes('TEACHER') ? 'TEACHER' : 'ADMIN'

  async function handleLogout() {
    try {
      // On success, ProtectedRoute sends the user back to the login page
      await signOut()
    } catch {
      showToast('La déconnexion a échoué. Réessayez.')
    }
  }

  return (
    <div className="flex min-h-screen bg-surface text-ink">
      <aside className="sticky top-0 flex h-screen w-62 flex-none flex-col gap-7 border-r border-line px-3.5 pt-6.5 pb-4.5">
        <div className="flex flex-col gap-0.5 px-2.5">
          <OctetLogo />
          <span className="pl-11 text-label text-ink-subtle">Espace formateur</span>
        </div>

        <nav aria-label="Navigation formateur" className="flex flex-col gap-0.5">
          <NavLink
            to="/formateur"
            end
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-sm px-2.5 py-2 text-body-strong transition-colors outline-none hover:bg-surface-subtle focus-visible:shadow-focus-ring ${
                isActive ? 'bg-surface-subtle font-semibold' : ''
              }`
            }
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-brand">
              <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H10v16H5.5A1.5 1.5 0 0 1 4 18.5z" />
              <path d="M14 4h4.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H14z" />
            </svg>
            Mes cours
          </NavLink>
        </nav>

        <span className="flex-1" />

        <div className="flex items-center gap-2.5 px-1.5">
          <Avatar name={user.name} size="xs" />
          <span className="flex min-w-0 flex-1 flex-col leading-tight">
            <span className="truncate text-body-sm font-medium">{user.name}</span>
            <span className="text-label text-ink-subtle">{roleLabel(role)}</span>
          </span>
          <button
            type="button"
            onClick={() => void handleLogout()}
            aria-label="Se déconnecter"
            className="flex size-9 cursor-pointer items-center justify-center rounded-sm text-ink-subtle transition-colors outline-none hover:bg-surface-subtle focus-visible:shadow-focus-ring"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3" />
              <path d="M10 16l-4-4 4-4M6 12h10" />
            </svg>
          </button>
        </div>
      </aside>

      <main className="min-w-0 flex-1">
        <Outlet />
      </main>
    </div>
  )
}
