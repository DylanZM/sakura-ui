import { useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  getSystemPreference,
  ReducedMotionContext,
  type ReducedMotionContextValue,
} from './context'

export function ReducedMotionProvider({ children }: { children: ReactNode }) {
  const [system, setSystem] = useState(getSystemPreference)
  const [override, setOverride] = useState<boolean | null>(null)

  useEffect(() => {
    if (!window.matchMedia) return
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event: MediaQueryListEvent) => setSystem(event.matches)
    query.addEventListener?.('change', onChange)
    return () => query.removeEventListener?.('change', onChange)
  }, [])

  const value = useMemo<ReducedMotionContextValue>(
    () => ({
      reduced: override ?? system,
      override,
      setOverride,
    }),
    [override, system],
  )

  return <ReducedMotionContext.Provider value={value}>{children}</ReducedMotionContext.Provider>
}
