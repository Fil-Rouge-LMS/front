import { createContext, useContext } from 'react'

export type ShowToast = (message: string) => void

export const ToastContext = createContext<ShowToast | null>(null)

// Renvoie la fonction qui affiche un toast
export function useToast() {
  const showToast = useContext(ToastContext)
  if (!showToast) {
    throw new Error('useToast doit être utilisé dans un <Toast_Provider>')
  }
  return showToast
}
