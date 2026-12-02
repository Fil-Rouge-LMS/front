type DeleteAccountCardProps = {
  // Click on "Contacter l'administrateur"
  onContact?: () => void
  className?: string
}

export function Delete_Account_Card({ onContact, className = '' }: DeleteAccountCardProps) {
  return (
    <section
      className={`flex flex-wrap items-center gap-4 rounded-3xl border border-line bg-surface px-6 py-5 ${className}`}
    >
      <div className="flex min-w-0 flex-1 flex-col">
        <h2 className="text-body-lg font-semibold text-ink">Supprimer mon compte</h2>
        <p className="text-body text-ink-muted">
          La suppression est faite par l'administrateur de l'école.
        </p>
      </div>

      {/* Red outline button */}
      <button
        type="button"
        onClick={onContact}
        className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border border-danger/25 bg-surface px-5 py-2.5 text-body-strong font-medium text-danger transition-colors hover:bg-danger-soft focus-visible:shadow-focus-ring focus-visible:outline-none"
      >
        Contacter l'administrateur
      </button>
    </section>
  )
}
