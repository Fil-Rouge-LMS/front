import { Outlet } from 'react-router'
import { roleLabel } from '../auth/roles'
import { Learner_Navbar } from '../components/Learner_Navbar'
import { useSession } from '../hooks/useSession'
import { useToast } from '../hooks/useToast'

// Learner space: navbar and active page below.
// Always rendered inside ProtectedRoute, so a user is signed in.
export function Learner_Layout() {
  const { user, signOut } = useSession()
  const showToast = useToast()

  if (!user) return null

  // Role shown under the name: "Apprenant" for a student, otherwise the first role
  const role = user.roles.includes('STUDENT') ? 'STUDENT' : user.roles[0]

  async function handleLogout() {
    try {
      // On success, ProtectedRoute sends the user back to the login page
      await signOut()
    } catch {
      showToast('La déconnexion a échoué. Réessayez.')
    }
  }

  return (
    <div className="min-h-screen bg-surface">
      <Learner_Navbar
        name={user.name}
        role={role ? roleLabel(role) : ''}
        onLogout={() => void handleLogout()}
      />

      <main className="px-[5%] py-12">
        <Outlet />
      </main>
    </div>
  )
}
