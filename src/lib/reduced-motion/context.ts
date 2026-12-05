import { createContext } from 'react'

export interface ReducedMotionContextValue {
  reduced: boolean
  override: boolean | null
  setOverride: (value: boolean | null) => void
}

export const ReducedMotionContext = createContext<ReducedMotionContextValue | null>(null)

export function getSystemPreference() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
