import { Link } from 'react-router'
import { AuthLayout } from '../../components/auth/AuthLayout'

// Public page of the school: the address shared with students lands here.
export function WelcomePage() {
  return (
    <AuthLayout
      icon="prompt"
      title="Bienvenue"
      subtitle="Suivez les cours de l'école, à votre rythme."
    >
      <nav
        aria-label="Accès à votre espace"
        className="flex flex-col items-center gap-1.5"
      >
        <Link
          to="/inscription"
          className="flex min-h-[46px] items-center justify-center rounded-full bg-brand px-[30px] font-semibold text-white hover:bg-brand-hover"
        >
          Créer mon compte
        </Link>
        <Link
          to="/connexion"
          className="flex min-h-11 items-center px-2.5 font-medium text-brand hover:text-brand-hover"
        >
          J'ai déjà un compte
        </Link>
      </nav>
    </AuthLayout>
  )
}
