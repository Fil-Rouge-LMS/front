import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { More } from '../icon/More'

export type ActionMenuItem =
  | {
      label: string
      onSelect: () => void
      // Action destructive affichée en rouge (ex. « Supprimer »)
      danger?: boolean
    }
  // Trait de séparation entre deux groupes d'actions
  | { separator: true }

type ActionMenuProps = {
  // Liste des actions : ajouter un élément au tableau ajoute une ligne
  items: ActionMenuItem[]
  // Nom du bouton « ⋯ » lu par les lecteurs d'écran
  'aria-label'?: string
  className?: string
}

// Bouton « ⋯ » qui ouvre en dessous un menu d'actions
export function Action_Menu({
  items,
  'aria-label': ariaLabel = "Plus d'actions",
  className = '',
}: ActionMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const getMenuItems = () =>
    Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]') ?? [])

  // Quand le menu s'ouvre : focus sur la première action,
  // et fermeture si on clique ailleurs dans la page
  useEffect(() => {
    if (!isOpen) return
    menuRef.current?.querySelector<HTMLButtonElement>('[role="menuitem"]')?.focus()

    const handleClickOutside = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen])

  const close = () => {
    setIsOpen(false)
    buttonRef.current?.focus()
  }

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const menuItems = getMenuItems()
    const currentIndex = menuItems.indexOf(document.activeElement as HTMLButtonElement)
    const focusAt = (index: number) => menuItems[index]?.focus()

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        focusAt((currentIndex + 1) % menuItems.length)
        break
      case 'ArrowUp':
        event.preventDefault()
        focusAt((currentIndex - 1 + menuItems.length) % menuItems.length)
        break
      case 'Home':
        event.preventDefault()
        focusAt(0)
        break
      case 'End':
        event.preventDefault()
        focusAt(menuItems.length - 1)
        break
      case 'Escape':
        event.preventDefault()
        close()
        break
      case 'Tab':
        setIsOpen(false)
        break
    }
  }

  return (
    <div ref={rootRef} className={`relative inline-block ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown') {
            event.preventDefault()
            setIsOpen(true)
          }
        }}
        className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-ink-muted transition-colors outline-none hover:bg-surface-subtle hover:text-ink focus-visible:shadow-focus-ring"
      >
        <More />
      </button>

      {isOpen && (
        <div
          ref={menuRef}
          role="menu"
          aria-label={ariaLabel}
          onKeyDown={handleMenuKeyDown}
          className="absolute top-full right-0 z-10 mt-2 min-w-56 animate-fade rounded-2xl border border-line bg-surface p-2 shadow-menu"
        >
          {items.map((item, index) =>
            'separator' in item ? (
              <hr key={`separator-${index}`} className="mx-2 my-2 border-line" />
            ) : (
              <button
                key={item.label}
                type="button"
                role="menuitem"
                onClick={() => {
                  close()
                  item.onSelect()
                }}
                className={`flex w-full cursor-pointer items-center rounded-sm px-4 py-2 text-left text-body-lg outline-none hover:bg-surface-subtle focus-visible:bg-surface-subtle ${item.danger ? 'text-danger' : 'text-ink'}`}
              >
                {item.label}
              </button>
            ),
          )}
        </div>
      )}
    </div>
  )
}
