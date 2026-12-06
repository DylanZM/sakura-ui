import { createContext, useContext, type ReactNode } from 'react'

export type AnimeToastTone = 'accent' | 'sakura' | 'beni' | 'gold' | 'lavender' | 'ink'
export type AnimeToastPlacement = 'bottom-right' | 'bottom-center' | 'top-right'

export interface AnimeToastOptions {
  title: ReactNode
  description?: ReactNode
  tone?: AnimeToastTone
  duration?: number
  icon?: ReactNode
  action?: ReactNode
}

export interface AnimeToastItem extends AnimeToastOptions {
  id: string
}

export interface AnimeToastApi {
  toast: (options: AnimeToastOptions | string) => string
  dismiss: (id: string) => void
  clear: () => void
}

export const ToastContext = createContext<AnimeToastApi | null>(null)

export function useAnimeToast(): AnimeToastApi {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useAnimeToast must be used inside <AnimeToastProvider>')
  }
  return context
}
