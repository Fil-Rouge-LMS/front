import { AuthLayout } from '../../components/auth/AuthLayout'
import { LoginForm } from '../../components/auth/LoginForm'

export function AdminLoginPage() {
  return (
    <AuthLayout
      icon="shield"
      badge="Administration"
      title="Connexion"
      subtitle="Connectez-vous pour gérer la plateforme de l'école."
    >
      <LoginForm />
    </AuthLayout>
  )
}
