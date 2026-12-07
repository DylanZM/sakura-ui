import { useId, useRef, useState, type ChangeEvent, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/cn'
import { useFx } from '@/lib/fx'
import { useReducedMotion } from '@/lib/reduced-motion'

export type AnimeToggleSize = 'sm' | 'md'

export interface AnimeToggleProps {
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  label?: ReactNode
  description?: ReactNode
  disabled?: boolean
  name?: string
  value?: string
  size?: AnimeToggleSize
  className?: string
  'aria-label'?: string
}

const dimensions = {
  sm: { trackW: 44, trackH: 24, knob: 18, pad: 3, border: 2 },
  md: { trackW: 56, trackH: 30, knob: 24, pad: 3, border: 2 },
}

export function AnimeToggle({
  checked,
  defaultChecked = false,
  onCheckedChange,
  label,
  description,
  disabled = false,
  name,
  value,
  size = 'md',
  className,
  'aria-label': ariaLabel,
}: AnimeToggleProps) {
  const [internal, setInternal] = useState(defaultChecked)
  const isControlled = checked !== undefined
  const isOn = isControlled ? checked : internal
  const trackRef = useRef<HTMLSpanElement>(null)
  const uid = useId()
  const labelId = `${uid}-label`
  const descriptionId = `${uid}-description`
  const fx = useFx()
  const reduced = useReducedMotion()

  const dims = dimensions[size]
  const travel = dims.trackW - dims.knob - dims.pad * 2
  // Absolute children are placed inside the track's border box, so subtract the
  // border to keep the knob optically centered in both axes.
  const inset = dims.pad - dims.border

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const next = event.target.checked
    if (!isControlled) setInternal(next)
    onCheckedChange?.(next)

    const el = trackRef.current
    if (!el) return
    fx.spawnFrom(el, {
      kind: 'splash',
      count: 10,
      tone: 'accent',
      angle: next ? -Math.PI / 2 : Math.PI / 2,
      power: 0.9,
    })
    fx.spawnFrom(el, {
      kind: 'sfx',
      text: 'カチッ',
      tone: 'accent',
      offsetX: -4,
      offsetY: -70,
      scale: 0.68,
    })
  }

  const knobAnimate = reduced
    ? { x: isOn ? travel : 0 }
    : {
        x: isOn ? travel : 0,
        scaleX: [1, 1.28, 1],
        scaleY: [1, 0.78, 1],
      }

  return (
    <label
      className={cn(
        'inline-flex cursor-pointer select-none items-center gap-3',
        disabled && 'cursor-not-allowed opacity-50',
        className,
      )}
    >
      <span className="relative inline-flex" style={{ width: dims.trackW, height: dims.trackH }}>
        <input
          type="checkbox"
          role="switch"
          className="peer sr-only"
          checked={isOn}
          disabled={disabled}
          name={name}
          value={value}
          aria-label={ariaLabel}
          aria-labelledby={label ? labelId : undefined}
          aria-describedby={description ? descriptionId : undefined}
          onChange={handleChange}
        />
        <motion.span
          ref={trackRef}
          aria-hidden="true"
          className={cn(
            'absolute inset-0 box-border rounded-full border-2 border-line transition-colors duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-accent',
            isOn ? 'bg-accent' : 'bg-paper-2',
          )}
          whileTap={disabled || reduced ? undefined : { scale: 0.96 }}
        >
          <motion.span
            className="absolute box-border rounded-full border-2 border-line bg-panel shadow-[1px_1px_0_0_var(--line)]"
            style={{
              width: dims.knob,
              height: dims.knob,
              top: inset,
              left: inset,
            }}
            initial={false}
            animate={knobAnimate}
            transition={
              reduced
                ? { duration: 0 }
                : {
                    x: { type: 'spring', stiffness: 560, damping: 22, mass: 0.65 },
                    scaleX: { duration: 0.34, times: [0, 0.4, 1], ease: 'easeOut' },
                    scaleY: { duration: 0.34, times: [0, 0.4, 1], ease: 'easeOut' },
                  }
            }
          />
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
