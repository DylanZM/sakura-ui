import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react'
import {
  ToastContext,
  type AnimeToastApi,
  type AnimeToastItem,
  type AnimeToastOptions,
  type AnimeToastPlacement,
} from './context'
import { AnimeToastViewport } from './AnimeToastViewport'

export interface AnimeToastProviderProps {
  children: ReactNode
  placement?: AnimeToastPlacement
  max?: number
}

export function AnimeToastProvider({
  children,
  placement = 'bottom-right',
  max = 4,
}: AnimeToastProviderProps) {
  const [items, setItems] = useState<AnimeToastItem[]>([])
  const counter = useRef(0)

  const dismiss = useCallback((id: string) => {
    setItems((current) => current.filter((item) => item.id !== id))
  }, [])

  const clear = useCallback(() => setItems([]), [])

  const toast = useCallback(
    (options: AnimeToastOptions | string) => {
      counter.current += 1
      const id = `toast-${counter.current}`
      const item = typeof options === 'string' ? { title: options } : options
      setItems((current) => [...current, { ...item, id }].slice(-max))
      return id
    },
    [max],
  )

  const api = useMemo<AnimeToastApi>(
    () => ({ toast, dismiss, clear }),
    [toast, dismiss, clear],
  )

  return (
    <ToastContext.Provider value={api}>
      {children}
      <AnimeToastViewport items={items} placement={placement} onDismiss={dismiss} />
    </ToastContext.Provider>
  )
}
