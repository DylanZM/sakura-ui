import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/cn'
import { useFx } from '@/lib/fx'
import { useReducedMotion } from '@/lib/reduced-motion'

export type AnimeSegmentedSize = 'sm' | 'md'

export interface AnimeSegmentedOption {
  value: string
  label: ReactNode
  icon?: ReactNode
  disabled?: boolean
}

export interface AnimeSegmentedProps {
  options: AnimeSegmentedOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  size?: AnimeSegmentedSize
  label?: string
  className?: string
}

const paddings: Record<AnimeSegmentedSize, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
}

export function AnimeSegmented({
  options,
  value,
  defaultValue,
  onValueChange,
  size = 'md',
  label = 'Sections',
  className,
}: AnimeSegmentedProps) {
  const firstEnabled = options.find((option) => !option.disabled)?.value ?? ''
  const [internal, setInternal] = useState(defaultValue ?? firstEnabled)
  const [direction, setDirection] = useState(1)
  const isControlled = value !== undefined
  const current = isControlled ? value : internal
  const id = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([])
  const timers = useRef<number[]>([])
  const fx = useFx()
  const reduced = useReducedMotion()

  useEffect(() => {
    const pending = timers.current
    return () => {
      pending.forEach((timer) => window.clearTimeout(timer))
    }
  }, [])

  const select = (next: string, optionElement?: HTMLButtonElement | null) => {
    if (next === current) return
    const option = options.find((item) => item.value === next)
    if (!option || option.disabled) return
    const prevIndex = options.findIndex((item) => item.value === current)
    const nextIndex = options.findIndex((item) => item.value === next)
    const dir = nextIndex >= prevIndex ? 1 : -1
    setDirection(dir)
    const previousButton = itemRefs.current[prevIndex]

    if (!isControlled) setInternal(next)
    onValueChange?.(next)

    if (reduced) return
    const root = rootRef.current
    const fromRect = previousButton?.getBoundingClientRect()
    const toRect = (optionElement ?? itemRefs.current[nextIndex])?.getBoundingClientRect()
    if (!root || !toRect) return

    if (fromRect) {
      fx.spawn({
        kind: 'puff',
        x: fromRect.left + (dir > 0 ? fromRect.width * 0.15 : fromRect.width * 0.85),
        y: fromRect.bottom - 6,
        count: 4,
        tone: 'lavender',
        power: 0.65,
        scale: 0.6,
      })
      fx.spawn({
        kind: 'wedge',
        x: fromRect.left + fromRect.width / 2,
        y: fromRect.top + fromRect.height / 2,
        count: 3,
        angle: dir > 0 ? 0 : Math.PI,
        power: 1.2,
        tone: 'accent',
        scale: 0.8,
      })
    }
    fx.spawn({
      kind: 'lines',
      x: toRect.left + toRect.width / 2,
      y: toRect.top + toRect.height / 2,
      count: 5,
      angle: dir > 0 ? 0 : Math.PI,
      power: 1.35,
      scale: 0.58,
      tone: 'ink',
    })
    fx.spawnFrom(root, {
      kind: 'ribbons',
      tone: 'lavender',
      scale: 0.6,
      power: 0.62,
    })
    fx.spawn({
      kind: 'sfx',
      x: toRect.left + toRect.width / 2 + dir * 14,
      y: toRect.top - 44,
      text: 'シュンッ',
      tone: 'accent',
      scale: 0.74,
    })
    const timer = window.setTimeout(() => {
      if (!reduced) {
        fx.spawn({
          kind: 'sfx',
          x: toRect.left + toRect.width / 2 - dir * 10,
          y: toRect.top + toRect.height + 38,
          text: 'キュッ',
          tone: 'accent',
          scale: 0.56,
        })
        fx.spawn({
          kind: 'chips',
          x: toRect.left + toRect.width / 2,
          y: toRect.bottom + 6,
          count: 3,
          power: 0.55,
          tone: 'accent',
          scale: 0.75,
        })
      }
    }, 220)
    timers.current.push(timer)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const enabled = options.filter((option) => !option.disabled)
    if (enabled.length === 0) return
    const currentPosition = Math.max(
      0,
      enabled.findIndex((option) => option.value === current),
    )
    let nextOption: AnimeSegmentedOption | null = null
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextOption = enabled[(currentPosition + 1) % enabled.length]
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextOption = enabled[(currentPosition - 1 + enabled.length) % enabled.length]
    } else if (event.key === 'Home') {
      nextOption = enabled[0]
    } else if (event.key === 'End') {
      nextOption = enabled[enabled.length - 1]
    }
    if (!nextOption) return
    event.preventDefault()
    const nextIndex = options.findIndex((option) => option.value === nextOption.value)
    select(nextOption.value, itemRefs.current[nextIndex])
    itemRefs.current[nextIndex]?.focus()
  }

  return (
    <div
      ref={rootRef}
      role="radiogroup"
      aria-label={label}
      data-dir={direction}
      style={{ '--seg-echo': `${-direction * 27}px` } as CSSProperties}
      onKeyDown={handleKeyDown}
      className={cn(
        'anime-segmented relative inline-flex w-fit touch-manipulation select-none items-center gap-1 rounded-full border-2 border-line bg-panel p-1.5 text-ink shadow-manga-sm',
        className,
      )}
    >
      {options.map((option, index) => {
        const active = option.value === current
        return (
          <button
            key={option.value}
            ref={(node) => {
              itemRefs.current[index] = node
            }}
            type="button"
            role="radio"
            aria-checked={active}
            disabled={option.disabled}
            tabIndex={option.disabled ? -1 : active ? 0 : -1}
            onClick={(event) => select(option.value, event.currentTarget)}
            className={cn(
              'anime-segmented-item relative z-10 inline-flex items-center gap-1.5 rounded-full font-extrabold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-40',
              paddings[size],
              active ? 'text-accent-ink' : 'text-ink hover:text-ink',
            )}
          >
            {active ? (
              <>
                <motion.span
                  layoutId={`anime-segmented-${id}`}
                  className={cn(
                    'anime-segmented-thumb absolute inset-0 rounded-full border-2 border-line bg-accent shadow-manga-sm',
                  )}
                  transition={
                    reduced
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 380, damping: 18, mass: 0.7 }
                  }
                />
                {!reduced ? (
                  <>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'anime-segmented-ghost anime-segmented-ghost-0 pointer-events-none absolute inset-0 rounded-full',
                      )}
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        'anime-segmented-ghost anime-segmented-ghost-1 pointer-events-none absolute inset-0 rounded-full',
                      )}
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        'anime-segmented-ghost anime-segmented-ghost-2 pointer-events-none absolute inset-0 rounded-full',
                      )}
                    />
                  </>
                ) : null}
              </>
            ) : null}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              {option.icon}
              {option.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
