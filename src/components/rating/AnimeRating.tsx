import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/cn'
import { useFx } from '@/lib/fx'
import { useReducedMotion } from '@/lib/reduced-motion'

export type AnimeRatingSize = 'sm' | 'md' | 'lg'
export type AnimeRatingVariant = 'default' | 'disabled' | 'locked'

export interface AnimeRatingProps {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  max?: number
  readOnly?: boolean
  disabled?: boolean
  variant?: AnimeRatingVariant
  size?: AnimeRatingSize
  label?: string
  hint?: ReactNode
  className?: string
}

const starSizes: Record<AnimeRatingSize, string> = {
  sm: 'size-7',
  md: 'size-8',
  lg: 'size-10',
}

const STAR_D =
  'M12 1.8l3.1 6.3 7 1-5 4.9 1.2 7L12 17.7 5.7 21l1.2-7-5-4.9 7-1z'

export function AnimeRating({
  value,
  defaultValue = 0,
  onValueChange,
  max = 5,
  readOnly = false,
  disabled: disabledProp = false,
  variant = 'default',
  size = 'md',
  label = 'Rating',
  hint,
  className,
}: AnimeRatingProps) {
  const [internal, setInternal] = useState(() => Math.min(Math.max(defaultValue, 0), max))
  const [hover, setHover] = useState(0)
  const isControlled = value !== undefined
  const variantDisabled = variant === 'disabled'
  const variantLocked = variant === 'locked'
  const disabled = disabledProp || variantDisabled
  const lockedReadOnly = readOnly || variantLocked
  const baseValue = Math.min(Math.max(isControlled ? value : internal, 0), max)
  const current = variantLocked ? max : variantDisabled ? 0 : baseValue
  const rootRef = useRef<HTMLDivElement>(null)
  const starRefs = useRef<Array<HTMLButtonElement | null>>([])
  const fx = useFx()
  const reduced = useReducedMotion()
  const inactive = lockedReadOnly || disabled

  const rate = (next: number, star?: HTMLButtonElement | null) => {
    if (inactive) return
    setHover(0)
    if (!isControlled) setInternal(next)
    onValueChange?.(next)

    if (reduced) return
    const root = rootRef.current
    if (!root) return
    const rect = root.getBoundingClientRect()
    const starRect = star?.getBoundingClientRect()
    fx.spawn({
      kind: 'zslash',
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      width: rect.width + 42,
      tone: 'accent',
      scale: 1,
    })
    fx.spawn({
      kind: 'chips',
      x: starRect ? starRect.left + starRect.width / 2 : rect.left + rect.width / 2,
      y: starRect ? starRect.top + starRect.height / 2 : rect.top + rect.height / 2,
      count: 5,
      power: 0.8,
      tone: 'accent',
      scale: 0.8,
    })
    if (next >= max) {
      const tipX = starRect ? starRect.left + starRect.width / 2 + 6 : rect.right - 20
      const tipY = starRect ? starRect.top + starRect.height / 2 : rect.top + 20
      fx.spawn({ kind: 'nova', x: tipX, y: tipY, tone: 'accent', scale: 1.05 })
      fx.spawn({ kind: 'puff', x: rect.left + 18, y: rect.top + rect.height / 2, count: 4, tone: 'lavender', power: 0.55 })
      fx.spawn({ kind: 'puff', x: rect.right - 18, y: rect.top + rect.height / 2, count: 4, tone: 'lavender', power: 0.55 })
      fx.spawn({
        kind: 'sfx',
        x: rect.left + rect.width / 2 - 4,
        y: rect.top - 46,
        text: 'キラァン',
        tone: 'accent',
        scale: 0.82,
      })
      fx.spawn({
        kind: 'spark',
        x: rect.right - 16,
        y: rect.top - 10,
        tone: 'accent',
        scale: 0.85,
      })
    } else {
      fx.spawn({
        kind: 'spark',
        x: starRect ? starRect.left + starRect.width / 2 + 10 : rect.left + rect.width / 2,
        y: starRect ? starRect.top + starRect.height / 2 - 12 : rect.top,
        tone: 'accent',
        scale: 1,
      })
      fx.spawn({
        kind: 'sfx',
        x: rect.left + rect.width / 2,
        y: rect.top - 44,
        text: 'シャラン',
        tone: 'accent',
        scale: 0.7,
      })
    }
  }

  const handleHover = (index: number) => {
    if (inactive) return
    if (hover === 0 && index > 0 && !reduced && rootRef.current) {
      fx.spawnFrom(rootRef.current, {
        kind: 'ribbons',
        tone: 'lavender',
        scale: 0.55,
        power: 0.65,
      })
    }
    setHover(index)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (inactive) return
    let next: number | null = null
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = Math.min(max, index + 1)
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = Math.max(1, index - 1)
    else if (event.key === 'Home') next = 1
    else if (event.key === 'End') next = max
    if (next === null) return
    event.preventDefault()
    rate(next, starRefs.current[next - 1])
    starRefs.current[next - 1]?.focus()
  }

  const display = hover > 0 ? hover : current

  return (
    <div className={cn('inline-flex flex-col gap-1.5', className)}>
      <div
        ref={rootRef}
        role="radiogroup"
        aria-label={label}
        aria-disabled={disabled || undefined}
        aria-readonly={lockedReadOnly || undefined}
        data-variant={variant}
        onPointerLeave={() => setHover(0)}
        className={cn(
          'anime-rating relative inline-flex w-fit touch-manipulation select-none items-center gap-1 rounded-full border-2 border-line bg-panel px-3.5 py-2 text-ink shadow-manga-sm',
          disabled && 'opacity-50',
        )}
      >
        <span aria-hidden="true" className="anime-rating-swoosh" />
        {Array.from({ length: max }, (_, idx) => {
          const index = idx + 1
          const committed = index <= current
          const preview = hover > 0 && index <= display && !committed
          return (
            <motion.button
              key={index}
              ref={(node) => {
                starRefs.current[idx] = node
              }}
              type="button"
              role="radio"
              aria-checked={index === current}
              aria-label={`${index} star${index > 1 ? 's' : ''}`}
              disabled={disabled}
              tabIndex={inactive ? -1 : index === Math.max(1, current) ? 0 : -1}
              onPointerEnter={() => handleHover(index)}
              onFocus={() => handleHover(index)}
              onBlur={() => setHover(0)}
              onClick={(event) => rate(index, event.currentTarget)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              whileTap={inactive || reduced ? undefined : { scale: 0.82, y: 2 }}
              whileHover={inactive || reduced ? undefined : { scale: 1.12, rotate: index % 2 ? -5 : 5 }}
              animate={
                reduced
                  ? undefined
                  : {
                      scale: preview ? 1.08 : 1,
                      y: 0,
                    }
              }
              transition={{ type: 'spring', stiffness: 560, damping: 16, mass: 0.5 }}
              className={cn(
                'anime-rating-star relative grid place-items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed',
                starSizes[size],
              )}
              data-committed={committed || undefined}
              data-preview={preview || undefined}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="anime-rating-star-svg size-full overflow-visible">
                <path d={STAR_D} />
              </svg>
            </motion.button>
          )
        })}
      </div>
      {hint ? <p className="text-xs leading-snug text-ink-soft">{hint}</p> : null}
    </div>
  )
}
