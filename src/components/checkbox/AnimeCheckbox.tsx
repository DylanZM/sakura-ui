import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type ReactNode,
} from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/cn'
import { useFx } from '@/lib/fx'
import { useReducedMotion } from '@/lib/reduced-motion'

export type AnimeCheckboxSize = 'sm' | 'md'

export interface AnimeCheckboxProps {
  checked?: boolean
  defaultChecked?: boolean
  indeterminate?: boolean
  onCheckedChange?: (checked: boolean) => void
  label?: ReactNode
  description?: ReactNode
  disabled?: boolean
  name?: string
  value?: string
  size?: AnimeCheckboxSize
  className?: string
  'aria-label'?: string
}

const sizes = {
  sm: { box: 20, radius: 5 },
  md: { box: 24, radius: 6 },
}

export function AnimeCheckbox({
  checked,
  defaultChecked = false,
  indeterminate,
  onCheckedChange,
  label,
  description,
  disabled = false,
  name,
  value,
  size = 'md',
  className,
  'aria-label': ariaLabel,
}: AnimeCheckboxProps) {
  const [internal, setInternal] = useState(defaultChecked)
  const [internalIndeterminate, setInternalIndeterminate] = useState(Boolean(indeterminate))
  const isControlled = checked !== undefined
  const isChecked = isControlled ? checked : internal
  const isIndeterminate = indeterminate ?? internalIndeterminate
  const inputRef = useRef<HTMLInputElement>(null)
  const boxRef = useRef<HTMLSpanElement>(null)
  const uid = useId()
  const labelId = `${uid}-label`
  const descriptionId = `${uid}-description`
  const fx = useFx()
  const reduced = useReducedMotion()

  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = isIndeterminate
  }, [isIndeterminate])

  const dims = sizes[size]

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const next = event.target.checked
    if (!isControlled) setInternal(next)
    setInternalIndeterminate(false)
    onCheckedChange?.(next)

    const el = boxRef.current
    if (!el || !next) return

    fx.spawnFrom(el, { kind: 'chips', count: 8, tone: 'accent', power: 0.9 })
    fx.spawnFrom(el, { kind: 'ring', tone: 'accent' })
    fx.spawnFrom(el, {
      kind: 'sfx',
      text: 'ズザッ',
      tone: 'accent',
      offsetX: 6,
      offsetY: -58,
      scale: 0.64,
    })
  }

  return (
    <label
      className={cn(
        'inline-flex cursor-pointer select-none items-start gap-3',
        disabled && 'cursor-not-allowed opacity-50',
        className,
      )}
    >
      <span className="relative inline-flex shrink-0" style={{ width: dims.box, height: dims.box }}>
        <input
          ref={inputRef}
          type="checkbox"
          className="peer sr-only"
          checked={isChecked}
          disabled={disabled}
          name={name}
          value={value}
          aria-label={ariaLabel}
          aria-labelledby={label ? labelId : undefined}
          aria-describedby={description ? descriptionId : undefined}
          onChange={handleChange}
        />
        <motion.span
          ref={boxRef}
          aria-hidden="true"
          className={cn(
            'absolute inset-0 flex items-center justify-center border-2 border-line shadow-manga-sm transition-colors duration-150 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-accent',
            isChecked || isIndeterminate ? 'bg-accent' : 'bg-panel',
          )}
          style={{ borderRadius: dims.radius }}
          initial={false}
          animate={
            reduced || !isChecked ? { scale: 1 } : { scale: [1, 1.14, 1] }
          }
          transition={
            reduced
              ? { duration: 0 }
              : { duration: 0.32, times: [0, 0.4, 1], ease: 'easeOut' }
          }
          whileTap={disabled || reduced ? undefined : { scale: 0.9 }}
        >
          {isIndeterminate ? (
            <motion.span
              className="block bg-accent-ink"
              style={{ width: dims.box * 0.52, height: 3, borderRadius: 2 }}
              initial={false}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.18 }}
            />
          ) : (
            <svg viewBox="0 0 24 24" className="size-[72%]" fill="none" aria-hidden="true">
              <motion.path
                d="M5 12.5l4.5 4.5L19 7"
                stroke="var(--accent-ink)"
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={false}
                animate={{ pathLength: isChecked ? 1 : 0 }}
                transition={{ duration: reduced ? 0 : 0.28, ease: 'easeOut' }}
              />
            </svg>
          )}
        </motion.span>
      </span>

      {label || description ? (
        <span className="flex flex-col">
          {label ? (
            <span id={labelId} className="text-sm font-semibold leading-tight">
              {label}
            </span>
          ) : null}
          {description ? (
            <span id={descriptionId} className="text-xs leading-tight text-ink-soft">
              {description}
            </span>
          ) : null}
        </span>
      ) : null}
    </label>
  )
}
