import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/cn'
import { useOptionalFx } from '@/lib/fx'
import { springs } from '@/lib/motion/springs'
import { useReducedMotion } from '@/lib/reduced-motion'
import type { AnimeToastItem } from './context'
import { toastTones } from './tone'

export interface AnimeToastCardProps {
  item: AnimeToastItem
  onDismiss: (id: string) => void
}

export function AnimeToastCard({ item, onDismiss }: AnimeToastCardProps) {
  const tone = item.tone ?? 'accent'
  const style = toastTones[tone]
  const duration = item.duration ?? 4200
  const cardRef = useRef<HTMLDivElement>(null)
  const sealRef = useRef<HTMLSpanElement>(null)
  const [paused, setPaused] = useState(false)
  const remaining = useRef(duration)
  const startedAt = useRef(0)
  const timer = useRef<number | undefined>(undefined)
  const fx = useOptionalFx()
  const reduced = useReducedMotion()

  const startTimer = useCallback(() => {
    window.clearTimeout(timer.current)
    startedAt.current = performance.now()
    timer.current = window.setTimeout(() => onDismiss(item.id), remaining.current)
  }, [item.id, onDismiss])

  useEffect(() => {
    startTimer()
    return () => window.clearTimeout(timer.current)
  }, [startTimer])

  useEffect(() => {
    const seal = sealRef.current
    if (!seal) return
    fx?.spawnFrom(seal, { kind: 'chips', count: 7, tone, power: 0.5 })
    fx?.spawnFrom(seal, {
      kind: 'sfx',
      text: style.sfx,
      tone,
      offsetX: -46,
      offsetY: -62,
      scale: 0.55,
    })
  }, [fx, tone, style.sfx])

  const pause = () => {
    if (paused) return
    window.clearTimeout(timer.current)
    remaining.current = Math.max(
      700,
      remaining.current - (performance.now() - startedAt.current),
    )
    setPaused(true)
  }

  const resume = () => {
    if (!paused) return
    setPaused(false)
    startTimer()
  }

  return (
    <motion.div
      ref={cardRef}
      layout
      role={tone === 'beni' ? 'alert' : 'status'}
      data-tone={tone}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 26, scale: 0.9, rotate: -1.5 }}
      animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1, rotate: 0 }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, x: 48, scale: 0.92, rotate: 1.5 }}
      transition={reduced ? { duration: 0.12 } : springs.toast}
      className="pointer-events-auto relative w-full overflow-hidden rounded-2xl border-2 border-line bg-panel shadow-manga"
      onPointerEnter={pause}
      onPointerLeave={resume}
      onFocusCapture={pause}
      onBlurCapture={resume}
    >
      <div className="flex items-start gap-3 p-3 pr-9">
        <span
          ref={sealRef}
          aria-hidden="true"
          className={cn(
            'jp grid size-11 shrink-0 place-items-center rounded-xl border-2 border-line text-xl font-black shadow-manga-sm',
            style.seal,
          )}
        >
          {item.icon ?? style.glyph}
        </span>

        <div className="min-w-0 flex-1 pt-0.5">
          <p className="text-sm font-bold leading-snug">{item.title}</p>
          {item.description ? (
            <p className="mt-0.5 text-xs leading-snug text-ink-soft">{item.description}</p>
          ) : null}
          {item.action ? <div className="mt-2">{item.action}</div> : null}
        </div>
      </div>

      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={() => onDismiss(item.id)}
        className="absolute right-2 top-2 grid size-6 place-items-center rounded-md border-2 border-line bg-paper-2 text-sm font-bold leading-none transition-colors hover:bg-accent hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        ×
      </button>

      <span
        aria-hidden="true"
        className={cn('toast-life absolute inset-x-0 bottom-0 h-1', style.progress)}
        style={{
          animationDuration: `${duration}ms`,
          animationPlayState: paused ? 'paused' : 'running',
        }}
      />
    </motion.div>
  )
}
