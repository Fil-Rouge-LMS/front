import type { ReactNode } from 'react'
import { Link, NavLink } from 'react-router'
import { Profile_Menu } from './Profile_Menu'
import { OctetLogo } from './brand/OctetLogo'
// import { Dashboard } from '../icon/Dashboard'
// import { Book } from '../icon/Book'
// import { Code } from '../icon/Code'
// import { Chart } from '../icon/Chart'

type NavItem = {
  label: string
  to: string
  icon: ReactNode
}

// Learner space links
const NAV_ITEMS: NavItem[] = [
  { label: 'Tableau de bord', to: '/tableau-de-bord', icon: null /* <Dashboard /> */ },
  { label: 'Catalogue', to: '/catalogue', icon: null /* <Book /> */ },
  { label: 'Mes cours', to: '/mes-cours', icon: null /* <Code /> */ },
  { label: 'Historique et résultats', to: '/historique', icon: null /* <Chart /> */ },
]

type LearnerNavbarProps = {
  // Connected user, passed to the profile menu
  name: string
  role: string
  onProfile?: () => void
  onSettings?: () => void
  onLogout?: () => void
  className?: string
}

// Top bar of the learner space
export function Learner_Navbar({
  name,
  role,
  onProfile,
  onSettings,
  onLogout,
  className = '',
}: LearnerNavbarProps) {
  return (
    <header className={`sticky top-0 z-40 border-b border-line bg-surface ${className}`}>
      <div className="flex h-16 items-stretch gap-8 px-[5%]">
        {/* Logo */}
        <Link
          to="/tableau-de-bord"
          aria-label="Octet, tableau de bord"
          className="flex items-center rounded-md text-ink outline-none focus-visible:shadow-focus-ring"
        >
          <OctetLogo />
        </Link>

        {/* Navigation links: NavLink adds aria-current="page" on the active one */}
        <nav aria-label="Navigation apprenant" className="flex items-stretch">
          <ul className="flex items-stretch gap-6">
            {NAV_ITEMS.map((item) => (
              <li key={item.to} className="flex">
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `-mb-px flex items-center gap-1.5 border-b-2 text-body-sm transition-colors outline-none focus-visible:text-brand ${
                      isActive
                        ? 'border-brand font-semibold text-ink'
                        : 'border-transparent font-medium text-ink-muted hover:text-ink'
                    }`
                  }
                >
                  <span
                    aria-hidden="true"
                    className="flex size-4 shrink-0 items-center justify-center empty:hidden"
                  >
                    {item.icon}
                  </span>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Profile menu on the right */}
        <div className="ml-auto flex items-center">
          <Profile_Menu
            name={name}
            role={role}
            onProfile={onProfile}
            onSettings={onSettings}
            onLogout={onLogout}
          />
        </div>
      </div>
    </header>
  )
}
