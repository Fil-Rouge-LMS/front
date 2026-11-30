import { Link } from 'react-router'
import { AuthLayout } from '../../components/auth/AuthLayout'
import { LoginForm } from '../../components/auth/LoginForm'

export function StudentLoginPage() {
  return (
    <AuthLayout
      icon="lock"
      title="Connexion"
      subtitle="Retrouvez vos cours là où vous les avez laissés."
    >
      <LoginForm />
      <p className="-mt-2 text-sm text-ink-muted">
        Pas encore de compte ?{' '}
        <Link
          to="/inscription"
          className="font-medium text-brand hover:text-brand-hover"
        >
          Créer mon compte
        </Link>
      </p>
    </AuthLayout>
  )
}
