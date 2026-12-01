import { useState } from 'react'
import { roleLabel } from '../auth/roles'
import { OctetLogo } from '../components/brand/OctetLogo'
import { ImageUploadField } from '../components/media/ImageUploadField'
import { useSession } from '../hooks/useSession'

export function DashboardPage() {
  const { user, signOut } = useSession()
  const [isSigningOut, setIsSigningOut] = useState(false)
  const [hasError, setHasError] = useState(false)

  async function handleSignOut() {
    setIsSigningOut(true)
    setHasError(false)
    try {
      // On success, ProtectedRoute sends the user back to a login page.
      await signOut()
    } catch {
      setHasError(true)
      setIsSigningOut(false)
    }
  }

  if (!user) return null

  const canUploadImages =
    user.roles.includes('TEACHER') || user.roles.includes('ADMIN')

  return (
    <div className="flex min-h-svh flex-col bg-white text-ink">
      <header className="flex items-center justify-between gap-4 px-6 py-7 sm:px-10">
        <OctetLogo />
        <button
          type="button"
          onClick={() => void handleSignOut()}
          disabled={isSigningOut}
          className="min-h-11 cursor-pointer rounded-full px-4 font-medium text-brand hover:bg-surface-subtle disabled:cursor-progress"
        >
          Se déconnecter
        </button>
      </header>
      <main className="mx-auto w-full max-w-[640px] flex-1 px-6 pt-8 pb-24">
        <h1 className="text-[30px] leading-[1.12] font-semibold tracking-[-0.035em]">
          Tableau de bord
        </h1>
        <p role="status" className="mt-2 text-base text-ink-muted">
          Vous êtes connecté en tant que {user.name}.
        </p>
        <dl className="mt-8 flex flex-col gap-4 rounded-[14px] bg-surface-subtle p-6">
          <div>
            <dt className="text-sm text-ink-muted">Adresse e-mail</dt>
            <dd className="font-medium break-words">{user.email}</dd>
          </div>
          <div>
            <dt className="text-sm text-ink-muted">
              {user.roles.length > 1 ? 'Rôles' : 'Rôle'}
            </dt>
            <dd className="font-medium">
              {user.roles.map(roleLabel).join(', ') || 'Aucun'}
            </dd>
          </div>
        </dl>
        {hasError && (
          <p role="alert" className="mt-4 text-sm text-danger">
            La déconnexion a échoué. Réessayez.
          </p>
        )}
        {canUploadImages && (
          // Temporary: lets teachers try the image upload until the lesson
          // editor exists. To move there, with the lessonId of the lesson.
          <section aria-labelledby="image-upload-title" className="mt-10">
            <h2
              id="image-upload-title"
              className="mb-4 text-xl font-semibold tracking-[-0.02em]"
            >
              Ajouter une image
            </h2>
            <ImageUploadField />
          </section>
        )}
      </main>
    </div>
  )
}
