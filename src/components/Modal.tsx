import { useEffect, useId, useRef, type ReactNode } from 'react'
import { Small_Primary_Button, type SmallPrimaryButtonStatus } from './Small_Primary_Button'

type ModalProps = {
  // Affiche ou cache la modale
  open: boolean
  onClose: () => void
  // Texte gris au-dessus du titre
  eyebrow?: string
  title: string
  // Contenu de la modale
  children: ReactNode
  // Bouton principal
  onConfirm?: () => void
  confirmLabel?: string
  // Afficher le chargement ou griser le bouton principal
  confirmStatus?: SmallPrimaryButtonStatus
  cancelLabel?: string
}


export function Modal({
  open,
  onClose,
  eyebrow,
  title,
  children,
  onConfirm,
  confirmLabel = 'Enregistrer',
  confirmStatus = 'default',
  cancelLabel = 'Annuler',
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      // Clic sur le fond flouté = fermer
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose()
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-form overflow-visible bg-transparent p-0 backdrop:bg-surface-overlay backdrop:backdrop-blur-sm"
    >
      {open && (
        <div className="relative animate-rise rounded-modal border border-line bg-surface px-9 pt-10 pb-9 shadow-modal">
          {eyebrow && <p className="mb-1 text-body-sm text-ink-subtle">{eyebrow}</p>}
          <h2 id={titleId} className="text-title-lg text-ink">
            {title}
          </h2>

          <div className="mt-6">{children}</div>

          {onConfirm && (
            <div className="mt-6 flex items-center justify-end gap-4">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer px-1 text-body-sm font-semibold text-ink-subtle transition-colors outline-none hover:text-ink-muted focus-visible:text-ink"
              >
                {cancelLabel}
              </button>
              <Small_Primary_Button status={confirmStatus} onClick={onConfirm}>
                {confirmLabel}
              </Small_Primary_Button>
            </div>
          )}
        </div>
      )}
    </dialog>
  )
}
