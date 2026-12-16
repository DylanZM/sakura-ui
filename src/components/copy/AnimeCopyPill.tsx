import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/cn'
import { useFx } from '@/lib/fx'
import { useReducedMotion } from '@/lib/reduced-motion'

type CopyPhase = 'idle' | 'copying' | 'flash' | 'copied' | 'resetting'

export interface AnimeCopyPillProps {
  value: string
  copiedLabel?: string
  onCopied?: (value: string) => void
  disabled?: boolean
  className?: string
  'aria-label'?: string
}

export function AnimeCopyPill({
  value,
  copiedLabel = 'Copied!',
  onCopied,
  disabled = false,
  className,
  'aria-label': ariaLabel,
}: AnimeCopyPillProps) {
  const [phase, setPhase] = useState<CopyPhase>('idle')
  const pillRef = useRef<HTMLButtonElement>(null)
  const timers = useRef<number[]>([])
  const fx = useFx()
  const reduced = useReducedMotion()

  const clearTimers = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer))
    timers.current = []
  }

  useEffect(() => clearTimers, [])

  const copy = () => {
    if (disabled) return
    try {
      void navigator.clipboard?.writeText(value).catch(() => {})
    } catch {
      // Clipboard access can be blocked; keep the visual feedback accessible.
    }
    onCopied?.(value)
    clearTimers()

    if (reduced) {
      setPhase('copied')
      timers.current.push(window.setTimeout(() => setPhase('idle'), 1800))
      return
    }

    setPhase('copying')
    const pill = pillRef.current

    timers.current.push(
      window.setTimeout(() => {
        setPhase('flash')
        if (pill) {
          fx.spawnFrom(pill, {
            kind: 'flash',
            tone: 'accent',
            scale: 1.05,
            offsetY: 0,
          })
          fx.spawnFrom(pill, {
            kind: 'sfx',
            text: 'カシャッ',
            tone: 'accent',
            offsetX: -12,
            offsetY: -54,
            scale: 0.82,
          })
        }
      }, 85),
    )

    timers.current.push(
      window.setTimeout(() => {
        setPhase('copied')
        if (!pill) return
        const rect = pill.getBoundingClientRect()
        fx.spawn({
          kind: 'cubes',
          x: rect.right - 22,
          y: rect.top - 28,
          count: 3,
          power: 0.8,
          tone: 'accent',
          angle: -2,
          scale: 0.74,
        })
        fx.spawn({
          kind: 'cubes',
          x: rect.right - 30,
          y: rect.bottom + 12,
          count: 3,
          power: 0.75,
          tone: 'sakura',
          angle: 1.15,
          scale: 0.7,
        })
        fx.spawn({
          kind: 'chips',
          x: rect.right - 14,
          y: rect.top - 10,
          count: 4,
          power: 0.65,
          tone: 'accent',
          scale: 0.8,
        })
        fx.spawn({
          kind: 'spark',
          x: rect.right - 4,
          y: rect.top - 2,
          tone: 'accent',
          scale: 0.95,
        })
      }, 230),
    )

    timers.current.push(
      window.setTimeout(() => {
        setPhase('resetting')
      }, 1930),
    )

    timers.current.push(
      window.setTimeout(() => {
        setPhase('idle')
      }, 2150),
    )
  }

  const copied = phase === 'copied'
  const label = copied ? copiedLabel : value

  return (
    <button
      ref={pillRef}
      type="button"
      disabled={disabled}
      aria-label={copied ? `${copiedLabel} ${value}` : ariaLabel ?? `Copy ${value}`}
      data-phase={phase}
      onClick={copy}
      className={cn(
        'anime-copy-pill group relative inline-flex min-h-[3.25rem] touch-manipulation select-none items-center justify-between gap-3.5 rounded-full border-2 border-line bg-panel py-0 pl-4 pr-2 text-left text-ink shadow-manga-sm outline-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
    >
      <span className="anime-copy-code truncate font-mono text-sm font-bold tracking-tight">
        <span key={label} className="anime-copy-label inline-block">
          {label}
        </span>
      </span>
      <span className="relative inline-flex size-9 shrink-0 items-center justify-center">
        <svg
          aria-hidden="true"
          viewBox="0 0 52 52"
          className="anime-copy-brackets pointer-events-none absolute -inset-3 size-[calc(100%+1.5rem)]"
        >
          <path d="M12 4H4v8M40 4h8v8M4 40v8h8M48 40v8h-8" />
        </svg>
        <span key={`tag-${phase}`} aria-hidden="true" className="anime-copy-tag">
          {copiedLabel}
        </span>
        <span
          className="anime-copy-button relative z-[2] grid size-9 place-items-center rounded-[10px] border-2 border-line bg-ink text-panel"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="anime-copy-icon size-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="7" y="7" width="9" height="10" rx="2" />
            <path d="M5 13H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v1" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="anime-copy-check absolute size-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={3.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3.5 10.5l4.2 4.2L16.5 5.5" />
          </svg>
        </span>
      </span>
    </button>
  )
}
