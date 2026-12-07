import {
  forwardRef,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type ChangeEvent,
  type ComponentPropsWithoutRef,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/cn'
import { useFx } from '@/lib/fx'
import { useReducedMotion } from '@/lib/reduced-motion'

export type AnimeSliderSize = 'sm' | 'md'

type SliderInputProps = Omit<
  ComponentPropsWithoutRef<'input'>,
  'type' | 'size' | 'value' | 'defaultValue' | 'onChange'
>

export interface AnimeSliderProps extends SliderInputProps {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  label?: ReactNode
  hint?: ReactNode
  size?: AnimeSliderSize
  showValue?: boolean
  formatValue?: (value: number) => ReactNode
  containerClassName?: string
}

const thumbSizes: Record<AnimeSliderSize, number> = { sm: 18, md: 26 }

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

export const AnimeSlider = forwardRef<HTMLInputElement, AnimeSliderProps>(function AnimeSlider(
  {
    value,
    defaultValue,
    onValueChange,
    label,
    hint,
    size = 'md',
    showValue = false,
    formatValue,
    containerClassName,
    className,
    id,
    min = 0,
    max = 100,
    step = 1,
    disabled,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
    onKeyDown,
    'aria-describedby': ariaDescribedBy,
    ...props
  },
  ref,
) {
  const inputRef = useRef<HTMLInputElement>(null)
  const thumbRef = useRef<HTMLSpanElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; t: number; moved: number } | null>(null)
  const lastFx = useRef(0)
  const uid = useId()
  const inputId = id ?? `${uid}-slider`
  const hintId = `${inputId}-hint`
  const fx = useFx()
  const reduced = useReducedMotion()

  const minNum = Number(min)
  const maxNum = Number(max)
  const isControlled = value !== undefined
  const [internal, setInternal] = useState(() =>
    defaultValue !== undefined ? Number(defaultValue) : minNum,
  )
  const current = isControlled ? Number(value) : internal
  const range = maxNum - minNum

  const percent =
    range > 0 ? clamp((clamp(current, minNum, maxNum) - minNum) / range, 0, 1) * 100 : 0

  const describedBy =
    [hint ? hintId : null, ariaDescribedBy].filter(Boolean).join(' ') || undefined

  useImperativeHandle(ref, () => inputRef.current as HTMLInputElement, [])

  const spawnAlongTrack = (
    ratio: number,
    options: Omit<Parameters<typeof fx.spawn>[0], 'x' | 'y'>,
  ) => {
    const el = trackRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    fx.spawn({
      ...options,
      x: rect.left + rect.width * clamp(ratio, 0, 1),
      y: rect.top + rect.height / 2,
    })
  }

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const next = Number(event.currentTarget.value)
    if (!isControlled) setInternal(next)
    onValueChange?.(next)
  }

  const handlePointerDown = (event: PointerEvent<HTMLInputElement>) => {
    onPointerDown?.(event)
    if (disabled) return
    drag.current = { x: event.clientX, t: performance.now(), moved: 0 }
    trackRef.current?.setAttribute('data-dragging', 'true')
    event.currentTarget.setPointerCapture?.(event.pointerId)
  }

  const handlePointerMove = (event: PointerEvent<HTMLInputElement>) => {
    onPointerMove?.(event)
    const state = drag.current
    if (!state || disabled || reduced) return

    const now = performance.now()
    const dx = event.clientX - state.x
    const dt = Math.max(1, now - state.t)
    const speed = Math.abs(dx) / dt

    state.moved += Math.abs(dx)
    state.x = event.clientX
    state.t = now

    if (speed < 0.32 || now - lastFx.current < 90) return
    lastFx.current = now

    const el = trackRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const ratio = clamp((event.clientX - rect.left) / rect.width, 0, 1)

    spawnAlongTrack(ratio, {
      kind: 'splash',
      angle: dx >= 0 ? Math.PI : 0,
      power: Math.min(1.05, 0.5 + speed * 0.45),
      count: 3,
      tone: dx >= 0 ? 'ink' : 'accent',
    })
  }

  const endDrag = (event: PointerEvent<HTMLInputElement>, cancel: boolean) => {
    if (!cancel) onPointerUp?.(event)
    else onPointerCancel?.(event)

    trackRef.current?.removeAttribute('data-dragging')
    const state = drag.current
    drag.current = null
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }

    if (!state || disabled || reduced) return
    if (state.moved < 2) {
      fx.spawnFrom(thumbRef.current, { kind: 'ring', tone: 'ink', power: 0.6 })
      return
    }
    if (cancel) return

    fx.spawnFrom(thumbRef.current, {
      kind: 'sfx',
      text: 'シューッ',
      tone: 'accent',
      offsetX: 10,
      offsetY: -34,
      scale: 0.62,
    })
    fx.spawnFrom(thumbRef.current, { kind: 'dust', tone: 'ink', count: 4 })
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event)
    if (disabled || reduced) return
    if (
      ![
        'ArrowLeft',
        'ArrowRight',
        'ArrowUp',
        'ArrowDown',
        'Home',
        'End',
        'PageUp',
        'PageDown',
      ].includes(event.key)
    ) {
      return
    }

    const now = performance.now()
    if (now - lastFx.current < 70) return
    lastFx.current = now
    fx.spawnFrom(thumbRef.current, { kind: 'dust', tone: 'ink', count: 2, offsetY: -2 })
  }

  const thumbSize = thumbSizes[size]

  return (
    <div className={cn('flex w-full flex-col gap-1.5', containerClassName)}>
      {label || showValue ? (
        <div className="flex items-baseline justify-between gap-3">
          {label ? (
            <label htmlFor={inputId} className="text-sm font-semibold leading-tight">
              {label}
            </label>
          ) : (
            <span />
          )}
          {showValue ? (
            <span className="text-xs font-bold tabular-nums text-ink-soft">
              {formatValue ? formatValue(current) : current}
            </span>
          ) : null}
        </div>
      ) : null}

      <div className={cn('relative flex items-center', size === 'sm' ? 'h-7' : 'h-9')}>
        <input
          {...props}
          ref={inputRef}
          id={inputId}
          type="range"
          min={min}
          max={max}
          step={step}
          value={current}
          disabled={disabled}
          aria-describedby={describedBy}
          onChange={handleChange}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={(event) => endDrag(event, false)}
          onPointerCancel={(event) => endDrag(event, true)}
          onKeyDown={handleKeyDown}
          className={cn(
            'peer absolute inset-0 z-20 h-full w-full cursor-pointer appearance-none bg-transparent opacity-0 disabled:cursor-not-allowed',
            className,
          )}
        />

        <div
          ref={trackRef}
          aria-hidden="true"
          className={cn(
            'anime-slider-track pointer-events-none relative w-full overflow-hidden rounded-full border-2 border-line bg-paper-2 shadow-[2px_2px_0_0_var(--accent-soft)] transition-[border-color,box-shadow] duration-150 peer-focus-visible:border-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent',
            size === 'sm' ? 'h-2.5' : 'h-3.5',
            disabled && 'opacity-50',
          )}
        >
          <div
            className="anime-slider-fill absolute inset-y-0 left-0 rounded-full bg-accent"
            style={{ width: `${percent}%` }}
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(135deg, transparent 0 5px, color-mix(in srgb, var(--ink) 14%, transparent) 5px 7px)',
              }}
            />
            <span className="absolute right-0 top-0 h-full w-[3px] bg-ink/25" />
            {!disabled ? (
              <motion.span
                aria-hidden="true"
                className="absolute right-1 top-1/2 h-[70%] w-1 -translate-y-1/2 rounded-full bg-ink/35"
                animate={
                  reduced
                    ? undefined
                    : { scaleY: [1, 1.5, 1], opacity: [0.45, 0.9, 0.45] }
                }
                transition={
                  reduced
                    ? { duration: 0 }
                    : { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }
                }
              />
            ) : null}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${percent}%` }}
        >
          <motion.span
            ref={thumbRef}
            initial={false}
            whileHover={disabled || reduced ? undefined : { scaleX: 1.1, scaleY: 1.1, rotate: -3 }}
            whileTap={disabled || reduced ? undefined : { scaleX: 1.18, scaleY: 0.84, rotate: -8 }}
            transition={{ type: 'spring', stiffness: 620, damping: 20, mass: 0.55 }}
            className={cn(
              'grid place-items-center rounded-full border-[3px] border-line bg-panel shadow-[2px_2px_0_0_var(--line)]',
              disabled && 'opacity-50',
            )}
            style={{ width: thumbSize, height: thumbSize }}
          >
            <span className="block h-[45%] w-[3px] rounded-full bg-accent" />
          </motion.span>
        </div>
      </div>

      {hint ? (
        <p id={hintId} className="text-xs leading-tight text-ink-soft">
          {hint}
        </p>
      ) : null}
    </div>
  )
})
