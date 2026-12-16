import {
  useId,
  useRef,
  useState,
  type ClipboardEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/cn'
import { CheckIcon } from '@/lib/icons'
import { useFx } from '@/lib/fx'
import { useReducedMotion } from '@/lib/reduced-motion'

export type AnimeOTPSize = 'sm' | 'md'

export interface AnimeOTPProps {
  value?: string
  defaultValue?: string
  length?: number
  onValueChange?: (value: string) => void
  onComplete?: (value: string) => void
  label?: ReactNode
  hint?: ReactNode
  error?: ReactNode
  disabled?: boolean
  size?: AnimeOTPSize
  className?: string
  'aria-label'?: string
}

const cellSizes: Record<AnimeOTPSize, string> = {
  sm: 'h-12 w-10',
  md: 'h-14 w-12',
}

function toDigits(value: string, length: number) {
  const digits = Array.from({ length }, (_, index) => value.replace(/\D/g, '')[index] ?? '')
  return digits
}

export function AnimeOTP({
  value,
  defaultValue = '',
  length = 4,
  onValueChange,
  onComplete,
  label,
  hint,
  error,
  disabled = false,
  size = 'md',
  className,
  'aria-label': ariaLabel,
}: AnimeOTPProps) {
  const [internalDigits, setInternalDigits] = useState(() => toDigits(defaultValue, length))
  const [hotIndex, setHotIndex] = useState<number | null>(null)
  const isControlled = value !== undefined
  const digits = isControlled ? toDigits(value, length) : internalDigits
  const complete = digits.every((digit) => digit !== '')
  const inputRefs = useRef<Array<HTMLInputElement | null>>([])
  const rowRef = useRef<HTMLDivElement>(null)
  const labelId = useId()
  const messageId = useId()
  const fx = useFx()
  const reduced = useReducedMotion()
  const wasCompleteRef = useRef(complete)

  const focusCell = (index: number) => {
    window.requestAnimationFrame(() => {
      const input = inputRefs.current[index]
      if (!input) return
      input.focus()
      input.select()
    })
  }

  const commit = (next: string[]) => {
    const joined = next.join('')
    if (!isControlled) setInternalDigits(next)
    onValueChange?.(joined)
    const nowComplete = next.every((digit) => digit !== '')
    if (nowComplete && !wasCompleteRef.current) onComplete?.(joined)
    wasCompleteRef.current = nowComplete
  }

  const playDigit = (index: number, next: string[]) => {
    if (reduced) return
    const cell = rowRef.current?.children[index] as HTMLElement | undefined
    const row = rowRef.current
    if (!cell || !row) return
    const cellRect = cell.getBoundingClientRect()
    const rowRect = row.getBoundingClientRect()
    const cx = cellRect.left + cellRect.width / 2
    const cy = cellRect.top + cellRect.height / 2
    const nowComplete = next.every((digit) => digit !== '')
    const linkIndex = length >= 3 ? length - 2 : -1
    setHotIndex(!nowComplete && index === linkIndex ? index : null)

    if (nowComplete) {
      const firstRect = (row.children[0] as HTMLElement | undefined)?.getBoundingClientRect() ?? cellRect
      const lastRect =
        (row.children[Math.min(length, row.children.length) - 1] as HTMLElement | undefined)?.getBoundingClientRect() ??
        cellRect
      const fromX = firstRect.left + firstRect.width / 2 - 18
      const fromY = firstRect.top + firstRect.height / 2 + 18
      const toX = lastRect.left + lastRect.width / 2 + 18
      const toY = lastRect.top + lastRect.height / 2 - 20
      const dx = toX - fromX
      const dy = toY - fromY
      const dist = Math.max(60, Math.hypot(dx, dy))

      fx.spawn({
        kind: 'flash',
        x: rowRect.left + rowRect.width / 2,
        y: rowRect.top + rowRect.height / 2,
        tone: 'accent',
        scale: 1.18,
      })
      fx.spawn({
        kind: 'bolt',
        x: fromX,
        y: fromY,
        angle: Math.atan2(dy, dx),
        power: dist / 118,
        scale: 1.05,
        tone: 'accent',
      })
      fx.spawn({
        kind: 'cubes',
        x: rowRect.left + rowRect.width * 0.34,
        y: rowRect.top - 10,
        count: 3,
        power: 0.85,
        tone: 'accent',
        angle: -Math.PI / 2,
        scale: 0.8,
      })
      fx.spawn({
        kind: 'cubes',
        x: rowRect.left + rowRect.width * 0.68,
        y: rowRect.bottom + 8,
        count: 3,
        power: 0.85,
        tone: 'sakura',
        angle: Math.PI / 2,
        scale: 0.8,
      })
      fx.spawn({
        kind: 'puff',
        x: rowRect.left + 8,
        y: rowRect.bottom,
        count: 4,
        tone: 'lavender',
        power: 0.65,
      })
      fx.spawn({
        kind: 'puff',
        x: rowRect.right - 8,
        y: rowRect.bottom,
        count: 4,
        tone: 'lavender',
        power: 0.65,
      })
      fx.spawn({
        kind: 'sfx',
        x: rowRect.left + rowRect.width / 2,
        y: rowRect.top - 46,
        text: 'ピッピッ',
        tone: 'accent',
        scale: 0.82,
      })
      fx.spawn({
        kind: 'spark',
        x: rowRect.right - 2,
        y: rowRect.top - 16,
        tone: 'accent',
        scale: 0.95,
      })
      return
    }

    if (index === linkIndex) {
      const prevCell = rowRef.current?.children[index - 1] as HTMLElement | undefined
      const prevRect = prevCell?.getBoundingClientRect() ?? cellRect
      const fromX = prevRect.left + prevRect.width * 0.65
      const fromY = prevRect.bottom - 8
      const toX = cellRect.right - 4
      const toY = cellRect.top + 10
      const dx = toX - fromX
      const dy = toY - fromY
      const dist = Math.max(48, Math.hypot(dx, dy))
      fx.spawn({
        kind: 'bolt',
        x: fromX,
        y: fromY,
        angle: Math.atan2(dy, dx),
        power: dist / 118,
        tone: 'accent',
        scale: 0.86,
      })
      fx.spawn({
        kind: 'cubes',
        x: cx,
        y: cellRect.top - 8,
        count: 3,
        power: 0.65,
        tone: 'accent',
        angle: -Math.PI / 2,
        scale: 0.68,
      })
      fx.spawn({
        kind: 'cubes',
        x: cx,
        y: cellRect.bottom + 8,
        count: 3,
        power: 0.65,
        tone: 'sakura',
        angle: Math.PI / 2,
        scale: 0.68,
      })
      fx.spawn({
        kind: 'wedge',
        x: cx,
        y: cy,
        count: 3,
        angle: index > 0 ? 0 : Math.PI,
        power: 1.1,
        tone: 'accent',
        scale: 0.7,
      })
      fx.spawn({
        kind: 'sfx',
        x: (prevRect.left + cellRect.right) / 2,
        y: cellRect.top - 42,
        text: 'ピッ',
        tone: 'accent',
        scale: 0.68,
      })
      return
    }

    fx.spawn({
      kind: 'lines',
      x: cx,
      y: cy,
      count: 16,
      scale: 0.52,
      power: 0.9,
      tone: 'ink',
    })
    fx.spawn({ kind: 'puff', x: cx, y: cy, count: 5, tone: 'lavender', power: 0.55, scale: 0.65 })
    if (index === 1) {
      fx.spawn({
        kind: 'sfx',
        x: cx - 6,
        y: cy - 42,
        text: 'カッ',
        tone: 'accent',
        scale: 0.74,
      })
    }
  }

  const handleInput = (index: number, raw: string) => {
    const numbers = raw.replace(/\D/g, '')
    const next = [...digits]
    if (!numbers) {
      next[index] = ''
      commit(next)
      return
    }
    if (numbers.length > 1) {
      let cursor = index
      for (const digit of numbers.slice(0, length - index)) {
        next[cursor] = digit
        cursor += 1
      }
      commit(next)
      playDigit(Math.min(cursor - 1, length - 1), next)
      focusCell(Math.min(cursor, length - 1))
      return
    }
    next[index] = numbers
    commit(next)
    playDigit(index, next)
    if (index < length - 1) focusCell(index + 1)
  }

  const handleKeyDown = (
    event: KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      event.preventDefault()
      const next = [...digits]
      next[index - 1] = ''
      commit(next)
      focusCell(index - 1)
    } else if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault()
      focusCell(index - 1)
    } else if (event.key === 'ArrowRight' && index < length - 1) {
      event.preventDefault()
      focusCell(index + 1)
    }
  }

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    if (disabled) return
    const numbers = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, length)
    if (!numbers) return
    event.preventDefault()
    const next = Array.from({ length }, (_, index) => numbers[index] ?? '')
    commit(next)
    const lastFilled = Math.min(numbers.length, length) - 1
    playDigit(lastFilled, next)
    focusCell(Math.min(numbers.length, length - 1))
  }

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label ? (
        <p id={labelId} className="text-sm font-bold text-ink">
          {label}
        </p>
      ) : null}
      <div
        ref={rowRef}
        role="group"
        aria-label={label ? undefined : ariaLabel ?? 'One-time code'}
        aria-labelledby={label ? labelId : undefined}
        aria-describedby={error || hint ? messageId : undefined}
        aria-invalid={error ? true : undefined}
        data-error={error ? 'true' : undefined}
        className="anime-otp-row relative inline-flex w-fit items-center gap-2.5"
      >
        {digits.map((digit, index) => (
          <motion.div
            key={index}
            data-filled={digit !== ''}
            data-hot={hotIndex === index ? 'true' : undefined}
            whileTap={disabled || reduced ? undefined : { scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 520, damping: 16, mass: 0.5 }}
            className={cn(
              'anime-otp-cell relative grid place-items-center rounded-xl border-2 border-line bg-panel shadow-manga-sm transition-colors focus-within:border-accent focus-within:bg-paper-2/70',
              cellSizes[size],
              error && 'border-beni',
            )}
          >
            <input
              ref={(node) => {
                inputRefs.current[index] = node
              }}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={1}
              autoComplete={index === 0 ? 'one-time-code' : 'off'}
              aria-label={`Digit ${index + 1} of ${length}`}
              aria-invalid={error ? true : undefined}
              value={digit}
              disabled={disabled}
              onFocus={(event) => event.currentTarget.select()}
              onChange={(event) => {
                const raw = event.target.value
                if (!/\d/.test(raw)) event.target.value = ''
                handleInput(index, raw)
              }}
              onKeyDown={(event) => handleKeyDown(event, index)}
              onPaste={handlePaste}
              className="size-full rounded-[10px] border-0 bg-transparent text-center font-mono text-2xl font-black text-ink caret-accent outline-none placeholder:text-ink-soft/40 disabled:cursor-not-allowed"
            />
          </motion.div>
        ))}
        {complete ? (
          <span aria-hidden="true" className="anime-otp-badge">
            <CheckIcon className="size-3.5" />
          </span>
        ) : null}
      </div>
      {error ? (
        <p id={messageId} className="text-xs font-semibold leading-snug text-beni">
          {error}
        </p>
      ) : hint ? (
        <p id={messageId} className="text-xs leading-snug text-ink-soft">
          {hint}
        </p>
      ) : null}
    </div>
  )
}
