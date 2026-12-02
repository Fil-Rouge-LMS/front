import { Link } from 'react-router'
import { AuthLayout } from '../../components/auth/AuthLayout'
import { RegisterForm } from '../../components/auth/RegisterForm'

export function RegisterPage() {
  return (
    <AuthLayout
      icon="user-plus"
      title="Créez votre compte"
      subtitle="Quelques secondes suffisent."
    >
      <RegisterForm />
      <p className="-mt-2 text-sm text-ink-muted">
        Déjà un compte ?{' '}
        <Link
          to="/connexion"
          className="font-medium text-brand hover:text-brand-hover"
        >
          Se connecter
        </Link>
      </p>
    </AuthLayout>
  )
}
