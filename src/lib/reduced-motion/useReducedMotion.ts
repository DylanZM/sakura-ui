import { useContext } from 'react'
import { getSystemPreference, ReducedMotionContext } from './context'

export function useReducedMotion() {
  const context = useContext(ReducedMotionContext)
  return context ? context.reduced : getSystemPreference()
}

export function useReducedMotionControl() {
  const context = useContext(ReducedMotionContext)
  if (!context) {
    throw new Error('useReducedMotionControl must be used inside <ReducedMotionProvider>')
  }
  return context
}
