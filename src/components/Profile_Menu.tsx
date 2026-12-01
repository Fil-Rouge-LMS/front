import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Profile_Button } from './Profile_Button'
import { getInitials } from '../utils/getInitials'
// import { User } from '../icon/User'
// import { Settings } from '../icon/Settings'
// import { Logout } from '../icon/Logout'

type ProfileMenuProps = {
  // User's full name
  name: string
  // Role shown in the button (e.g. "Apprenante")
  role: string
  // Status shown in green in the menu header (defaults to "Connecté")
  statusLabel?: string
  onProfile?: () => void
  onSettings?: () => void
  onLogout?: () => void
  className?: string
}

// Profile_Button that opens a menu below it: user header, profile, settings, logout
export function Profile_Menu({
  name,
  role,
  statusLabel = 'Connecté',
  onProfile,
  onSettings,
  onLogout,
  className = '',
}: ProfileMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const getMenuItems = () =>
    Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]') ?? [])

  // When the menu opens: focus the first action,
  useEffect(() => {
    if (!isOpen) return
    getMenuItems()[0]?.focus()

    const handleClickOutside = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen])

  // Close and give the focus back to the profile button
  const close = () => {
    setIsOpen(false)
    rootRef.current?.querySelector<HTMLButtonElement>('button')?.focus()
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

  // One menu row: icon slot on the left, then the text
  const item = (label: string, icon: ReactNode, onSelect?: () => void, danger = false) => (
    <button
      type="button"
      role="menuitem"
      onClick={() => {
        close()
        onSelect?.()
      }}
      className={`flex w-full cursor-pointer items-center gap-3 rounded-sm px-3 py-2.5 text-left text-body-lg outline-none hover:bg-surface-subtle focus-visible:bg-surface-subtle ${danger ? 'text-danger' : 'text-ink'}`}
    >
      <span aria-hidden="true" className="flex size-5 shrink-0 items-center justify-center">
        {icon}
      </span>
      {label}
    </button>
  )

  return (
    <div ref={rootRef} className={`relative inline-block ${className}`}>
      <Profile_Button
        name={name}
        role={role}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown') {
            event.preventDefault()
            setIsOpen(true)
          }
        }}
      />

      {isOpen && (
        <div
          ref={menuRef}
          role="menu"
          aria-label={`Menu de ${name}`}
          onKeyDown={handleMenuKeyDown}
          className="absolute top-full right-0 z-10 mt-2 w-72 animate-fade rounded-2xl border border-line bg-surface p-2 shadow-menu"
        >
          {/* Header: initials, name and status */}
          <div className="flex items-center gap-3 px-3 py-2">
            <span
              aria-hidden="true"
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-soft text-body-strong font-semibold text-brand select-none"
            >
              {getInitials(name)}
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-body-lg font-semibold text-ink">{name}</span>
              <span className="flex items-center gap-1.5 text-body-sm text-success">
                <span aria-hidden="true" className="size-2 rounded-full bg-success" />
                {statusLabel}
              </span>
            </span>
          </div>

          <hr className="mx-1 my-2 border-line" />

          {item('Mon profil', null /* <User /> */, onProfile)}
          {item('Paramètres du compte', null /* <Settings /> */, onSettings)}

          <hr className="mx-1 my-2 border-line" />

          {item('Se déconnecter', null /* <Logout /> */, onLogout, true)}
        </div>
      )}
    </div>
  )
}
