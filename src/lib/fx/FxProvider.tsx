import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import { useReducedMotion } from '../reduced-motion'
import { FxContext } from './context'
import { FXEngine } from './engine'
import type { FxApi } from './types'

export function FxProvider({ children }: { children: ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const engineRef = useRef<FXEngine | null>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const engine = new FXEngine()
    engineRef.current = engine
    if (canvasRef.current) engine.mount(canvasRef.current)

    return () => {
      engine.unmount()
      engineRef.current = null
    }
  }, [])

  useEffect(() => {
    engineRef.current?.setReducedMotion(reduced)
  }, [reduced])

  const api = useMemo<FxApi>(
    () => ({
      spawn: (options) => engineRef.current?.spawn(options),
      spawnFrom: (el, options) => engineRef.current?.spawnFrom(el, options),
    }),
    [],
  )

  return (
    <FxContext.Provider value={api}>
      {children}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{ zIndex: 'var(--z-fx)' }}
      />
    </FxContext.Provider>
  )
}
