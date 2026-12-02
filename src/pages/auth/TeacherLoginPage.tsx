import { AuthLayout } from '../../components/auth/AuthLayout'
import { LoginForm } from '../../components/auth/LoginForm'

export function TeacherLoginPage() {
  return (
    <AuthLayout
      icon="book"
      badge="Espace formateur"
      title="Connexion"
      subtitle="Avec l'adresse sur laquelle vous avez reçu votre invitation."
    >
      <LoginForm />
    </AuthLayout>
  )
}
