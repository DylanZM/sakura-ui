import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/cn'
import { useFx } from '@/lib/fx'
import { useReducedMotion } from '@/lib/reduced-motion'

export type AnimeProgressSize = 'sm' | 'md' | 'lg'
export type AnimeProgressTone = 'accent' | 'sakura' | 'gold' | 'beni'
export type AnimeProgressVariant = 'bar' | 'circular'

export interface AnimeProgressProps
  extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  value?: number
  max?: number
  label?: ReactNode
  hint?: ReactNode
  showValue?: boolean
  indeterminate?: boolean
  size?: AnimeProgressSize
  tone?: AnimeProgressTone
  variant?: AnimeProgressVariant
  formatValue?: (value: number, max: number) => ReactNode
  containerClassName?: string
}

const trackSizes: Record<AnimeProgressSize, string> = {
  sm: 'h-2',
  md: 'h-3',
  lg: 'h-4',
}

const circularSizes: Record<AnimeProgressSize, { size: number; stroke: number }> = {
  sm: { size: 64, stroke: 6 },
  md: { size: 92, stroke: 8 },
  lg: { size: 128, stroke: 10 },
}

const readoutSizes: Record<AnimeProgressSize, string> = {
  sm: 'text-sm',
  md: 'text-lg',
  lg: 'text-2xl',
}

const fills: Record<AnimeProgressTone, string> = {
  accent: 'bg-accent',
  sakura: 'bg-sakura',
  gold: 'bg-gold',
  beni: 'bg-beni',
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

export const AnimeProgress = forwardRef<HTMLDivElement, AnimeProgressProps>(function AnimeProgress(
  {
    value = 0,
    max = 100,
    label,
    hint,
    showValue = true,
    indeterminate = false,
    size = 'md',
    tone = 'accent',
    variant = 'bar',
    formatValue,
    containerClassName,
    className,
    id,
    'aria-label': ariaLabel,
    ...props
  },
  ref,
) {
  const trackRef = useRef<HTMLDivElement>(null)
  const previous = useRef(value)
  const lastGrind = useRef(0)
  const lastWord = useRef(0)
  const uid = useId()
  const labelId = `${uid}-progress-label`
  const hintId = `${uid}-progress-hint`
  const fx = useFx()
  const reduced = useReducedMotion()

  const safeMax = max > 0 ? max : 100
  const clamped = clamp(Number.isFinite(value) ? value : 0, 0, safeMax)
  const percent = (clamped / safeMax) * 100
  const isCircular = variant === 'circular'
  const circle = circularSizes[size]
  const outline = circle.stroke + 4
  const knobRadius = circle.stroke * 0.78
  const inset = Math.max(outline / 2, knobRadius + 1) + 5
  const radius = circle.size / 2 - inset
  const center = circle.size / 2
  const tipAngle = (percent / 100) * Math.PI * 2
  const tipX = center + Math.cos(tipAngle) * radius
  const tipY = center + Math.sin(tipAngle) * radius

  useEffect(() => {
    const previousValue = previous.current
    previous.current = value

    if (indeterminate || reduced || !Number.isFinite(value) || value <= previousValue) return

    const el = trackRef.current
    if (!el) return

    const now = performance.now()
    if (now - lastGrind.current < 120) return
    lastGrind.current = now

    const rect = el.getBoundingClientRect()
    const ratio = clamp(clamped / safeMax, 0, 1)
    const angle = -Math.PI / 2 + ratio * Math.PI * 2
    const x = isCircular
      ? rect.left + rect.width / 2 + Math.cos(angle) * (rect.width / 2 - 8)
      : rect.left + rect.width * ratio
    const y = isCircular
      ? rect.top + rect.height / 2 + Math.sin(angle) * (rect.width / 2 - 8)
      : rect.top + rect.height / 2

    fx.spawn({ kind: 'chips', x, y, count: 4, tone, power: 0.65 })
    fx.spawn({ kind: 'dust', x, y, count: 3, tone: 'ink' })

    if (now - lastWord.current > 1400) {
      lastWord.current = now
      const room = rect.right - x
      fx.spawn({
        kind: 'sfx',
        text: 'ゴリゴリ',
        x: isCircular ? rect.left + rect.width / 2 + 24 : room > 110 ? x + 58 : x - 66,
        y: isCircular ? rect.top - 10 : y,
        tone,
        scale: 0.66,
      })
    }
  }, [value, clamped, safeMax, indeterminate, reduced, tone, fx, isCircular])

  const describedBy = hint ? hintId : undefined
  const readout = formatValue ? formatValue(clamped, safeMax) : `${Math.round(percent)}%`

  const aria = {
    role: 'progressbar' as const,
    'aria-label': ariaLabel,
    'aria-labelledby': !ariaLabel && label ? labelId : undefined,
    'aria-describedby': describedBy,
    'aria-valuemin': 0,
    'aria-valuemax': safeMax,
    'aria-valuenow': indeterminate ? undefined : clamped,
    'aria-busy': indeterminate || undefined,
  }

  return (
    <div
      ref={ref}
      id={id}
      {...aria}
      {...props}
      className={cn(
        isCircular ? 'inline-flex flex-col items-center gap-1.5' : 'flex w-full flex-col gap-1.5',
        containerClassName,
        className,
      )}
    >
      {isCircular ? (
        <>
          <div
            ref={trackRef}
            aria-hidden="true"
            className="relative overflow-hidden"
            style={{ width: circle.size, height: circle.size }}
          >
            <svg
              viewBox={`0 0 ${circle.size} ${circle.size}`}
              className="block size-full"
              style={{ transform: 'rotate(-90deg)' }}
            >
              <circle
                cx={center}
                cy={center}
                r={radius}
                fill="none"
                stroke="var(--line)"
                strokeWidth={outline}
              />
              <circle
                cx={center}
                cy={center}
                r={radius}
                fill="none"
                stroke="var(--paper-2)"
                strokeWidth={circle.stroke}
              />
              {indeterminate ? (
                <motion.g
                  animate={reduced ? undefined : { rotate: 360 }}
                  transition={{ duration: 1.5, ease: 'linear', repeat: Infinity }}
                  style={{ transformOrigin: `${center}px ${center}px`, transformBox: 'view-box' }}
                >
                  <circle
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="none"
                    pathLength={100}
                    strokeDasharray="20 80"
                    strokeLinecap="round"
                    strokeWidth={circle.stroke}
                    style={{ stroke: `var(--${tone})` }}
                  />
                </motion.g>
              ) : (
                <>
                  <motion.circle
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="none"
                    pathLength={100}
                    strokeDasharray={100}
                    strokeLinecap="round"
                    strokeWidth={circle.stroke}
                    initial={false}
                    animate={{ strokeDashoffset: 100 - percent }}
                    transition={
                      reduced
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 130, damping: 24, mass: 0.7 }
                    }
                    style={{ stroke: `var(--${tone})` }}
                  />
                  {percent > 0 ? (
                    <circle
                      cx={tipX}
                      cy={tipY}
                      r={knobRadius}
                      fill="var(--panel)"
                      stroke="var(--line)"
                      strokeWidth={2}
                    />
                  ) : null}
                </>
              )}
            </svg>

            <div className="absolute inset-0 grid place-content-center overflow-hidden rounded-full text-center leading-tight">
              {indeterminate ? (
                <span className="text-[10px] font-bold tracking-normal text-ink-soft">···</span>
              ) : showValue ? (
                <span className={cn('manga-title tabular-nums', readoutSizes[size])}>{readout}</span>
              ) : null}
            </div>
          </div>
          {label ? (
            <span
              id={labelId}
              className="block text-balance text-center text-[10px] font-bold uppercase leading-tight tracking-[0.14em] text-ink-soft [overflow-wrap:anywhere]"
              style={{ maxWidth: circle.size }}
            >
              {label}
            </span>
          ) : null}
          {hint ? (
            <p id={hintId} className="max-w-[14rem] text-center text-xs leading-tight text-ink-soft">
              {hint}
            </p>
          ) : null}
        </>
      ) : (
        <>
          {label || showValue ? (
            <div className="flex items-baseline justify-between gap-3">
              {label ? (
                <span id={labelId} className="text-sm font-semibold leading-tight">
                  {label}
                </span>
              ) : (
                <span />
              )}
              <span className="text-xs font-bold tabular-nums text-ink-soft">
                {indeterminate ? '···' : readout}
              </span>
            </div>
          ) : null}

          <div
            ref={trackRef}
            aria-hidden="true"
            className={cn(
              'relative w-full overflow-hidden rounded-full border-2 border-line bg-paper-2 shadow-[2px_2px_0_0_var(--accent-soft)]',
              trackSizes[size],
            )}
          >
            {indeterminate ? (
              <motion.div
                initial={false}
                animate={reduced ? { x: 0 } : { x: ['-120%', '260%'] }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { duration: 1.5, ease: 'easeInOut', repeat: Infinity }
                }
                className={cn('absolute inset-y-0 w-2/5 rounded-full', fills[tone])}
              />
            ) : (
              <motion.div
                initial={false}
                animate={{ width: `${percent}%` }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 140, damping: 24, mass: 0.7 }
                }
                className={cn('absolute inset-y-0 left-0 rounded-full', fills[tone])}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(135deg, transparent 0 6px, color-mix(in srgb, var(--ink) 16%, transparent) 6px 8px)',
                  }}
                />
                <span className="absolute right-0 top-0 h-full w-[3px] bg-ink/25" />
              </motion.div>
            )}
          </div>

          {hint ? (
            <p id={hintId} className="text-xs leading-tight text-ink-soft">
              {hint}
            </p>
          ) : null}
        </>
      )}
    </div>
  )
})
