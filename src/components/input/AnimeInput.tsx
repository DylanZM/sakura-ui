import {
  forwardRef,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  type ChangeEvent,
  type ComponentPropsWithoutRef,
  type FocusEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { motion, useAnimationControls } from 'motion/react'
import { cn } from '@/lib/cn'
import { useFx } from '@/lib/fx'

export type AnimeInputSize = 'sm' | 'md'

type MotionInputProps = ComponentPropsWithoutRef<typeof motion.input>

export interface AnimeInputProps extends Omit<MotionInputProps, 'ref' | 'size'> {
  label?: ReactNode
  hint?: ReactNode
  error?: ReactNode
  size?: AnimeInputSize
  containerClassName?: string
}

let measureCanvas: HTMLCanvasElement | null = null

function measureTextWidth(text: string, font: string) {
  if (typeof document === 'undefined') return 0
  if (!measureCanvas) measureCanvas = document.createElement('canvas')
  const context = measureCanvas.getContext('2d')
  if (!context) return 0
  context.font = font
  return context.measureText(text).width
}

function caretPoint(input: HTMLInputElement) {
  const rect = input.getBoundingClientRect()
  const styles = getComputedStyle(input)
  const paddingLeft = Number.parseFloat(styles.paddingLeft) || 0
  const paddingRight = Number.parseFloat(styles.paddingRight) || 0
  const font = `${styles.fontWeight} ${styles.fontSize} ${styles.fontFamily}`
  const position = input.selectionStart ?? input.value.length
  const before = input.value.slice(0, position)
  const width = measureTextWidth(before, font)

  return {
    x: rect.left + paddingLeft + Math.min(width, rect.width - paddingLeft - paddingRight),
    y: rect.bottom - 4,
  }
}

export const AnimeInput = forwardRef<HTMLInputElement, AnimeInputProps>(function AnimeInput(
  {
    label,
    hint,
    error,
    size = 'md',
    containerClassName,
    className,
    id,
    onFocus,
    onKeyDown,
    onChange,
    ...props
  },
  ref,
) {
  const inputRef = useRef<HTMLInputElement>(null)
  const controls = useAnimationControls()
  const uid = useId()
  const inputId = id ?? `${uid}-input`
  const hintId = `${inputId}-hint`
  const errorId = `${inputId}-error`
  const lastDust = useRef(0)
  const previousError = useRef(error)
  const fx = useFx()

  useImperativeHandle(ref, () => inputRef.current as HTMLInputElement, [])

  useEffect(() => {
    const hadError = Boolean(previousError.current)
    previousError.current = error
    if (!error || hadError) return

    controls.start({
      x: [0, -6, 6, -4, 4, 0],
      transition: { duration: 0.38, ease: 'easeInOut' },
    })
    fx.spawnFrom(inputRef.current, {
      kind: 'sfx',
      text: 'ドキッ',
      tone: 'beni',
      offsetX: 28,
      offsetY: -34,
      scale: 0.6,
    })
  }, [error, controls, fx])

  const dust = (input: HTMLInputElement) => {
    const now = performance.now()
    if (now - lastDust.current < 70) return
    lastDust.current = now
    const { x, y } = caretPoint(input)
    fx.spawn({ kind: 'dust', x, y, count: 3, tone: 'ink' })
  }

  const describedBy = error ? errorId : hint ? hintId : undefined

  return (
    <div className={cn('flex w-full flex-col gap-1.5', containerClassName)}>
      {label ? (
        <label htmlFor={inputId} className="text-sm font-semibold leading-tight">
          {label}
        </label>
      ) : null}

      <motion.input
        {...props}
        ref={inputRef}
        id={inputId}
        animate={controls}
        initial={false}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          'w-full rounded-xl border-2 border-line bg-panel px-4 text-sm font-medium text-ink shadow-manga-sm transition-[border-color,box-shadow,background-color] duration-150 placeholder:text-ink-soft/60 focus-visible:border-sakura focus-visible:shadow-manga focus-visible:ring-4 focus-visible:ring-sakura/25 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
          size === 'md' ? 'h-12' : 'h-10 px-3 text-xs',
          error && 'border-beni focus-visible:border-beni focus-visible:ring-beni/25',
          className,
        )}
        onFocus={(event: FocusEvent<HTMLInputElement>) => {
          onFocus?.(event)
          fx.spawnFrom(event.currentTarget, { kind: 'ring', tone: 'sakura' })
        }}
        onKeyDown={(event: KeyboardEvent<HTMLInputElement>) => {
          onKeyDown?.(event)
          if (event.key.length === 1 || event.key === 'Backspace') dust(event.currentTarget)
        }}
        onChange={(event: ChangeEvent<HTMLInputElement>) => {
          onChange?.(event)
          dust(event.currentTarget)
        }}
      />

      {error ? (
        <p id={errorId} className="text-xs font-semibold leading-tight text-beni">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-xs leading-tight text-ink-soft">
          {hint}
        </p>
      ) : null}
    </div>
  )
})
