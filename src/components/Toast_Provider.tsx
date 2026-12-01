import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ToastContext } from '../hooks/useToast'

// Temps d'affichage du toast & durée de l'animation de sortie
const VISIBLE_DURATION_MS = 3000
const LEAVE_DURATION_MS = 200

type ToastState = {
  // Change à chaque nouveau toast pour relancer l'animation d'entrée
  id: number
  message: string
  isLeaving: boolean
}

export function Toast_Provider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastState | null>(null)
  const timeoutsRef = useRef<number[]>([])

  const clearTimeouts = () => {
    timeoutsRef.current.forEach((timeout) => window.clearTimeout(timeout))
    timeoutsRef.current = []
  }

  // Annuler les minuteurs si l'app est démontée
  useEffect(() => clearTimeouts, [])

  // Nouveau toast remplace celui en cours
  const showToast = useCallback((message: string) => {
    clearTimeouts()
    setToast({ id: Date.now(), message, isLeaving: false })

    timeoutsRef.current.push(
      window.setTimeout(() => {
        setToast((current) => current && { ...current, isLeaving: true })
      }, VISIBLE_DURATION_MS),
      window.setTimeout(() => setToast(null), VISIBLE_DURATION_MS + LEAVE_DURATION_MS),
    )
  }, [])

  return (
    <ToastContext.Provider value={showToast}>
      {children}

      {/* Zone toujours présente pour que les lecteurs d'écran annoncent chaque message */}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 top-6 z-50 flex justify-center px-4"
      >
        {toast && (
          <div
            key={toast.id}
            className={`rounded-full bg-toast px-5 py-2.5 text-body font-medium text-on-brand shadow-menu ${
              toast.isLeaving
                ? '-translate-y-6 opacity-0 transition duration-200'
                : 'animate-slide-down'
            }`}
          >
            {toast.message}
          </div>
        )}
      </div>
    </ToastContext.Provider>
  )
}
