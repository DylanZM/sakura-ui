import * as RadioGroup from '@radix-ui/react-radio-group'
import { motion } from 'motion/react'
import {
  forwardRef,
  useId,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react'
import { cn } from '@/lib/cn'
import { useFx } from '@/lib/fx'
import { useReducedMotion } from '@/lib/reduced-motion'

export interface AnimeRadioGroupProps
  extends ComponentPropsWithoutRef<typeof RadioGroup.Root> {
  label?: ReactNode
  description?: ReactNode
}

export function AnimeRadioGroupRoot({
  label,
  description,
  orientation = 'vertical',
  className,
  children,
  ...props
}: AnimeRadioGroupProps) {
  const labelId = useId()
  const descriptionId = useId()

  return (
    <RadioGroup.Root
      orientation={orientation}
      aria-labelledby={label ? labelId : props['aria-labelledby']}
      aria-describedby={description ? descriptionId : props['aria-describedby']}
      className={cn(
        'flex gap-2.5',
        orientation === 'horizontal' ? 'flex-row flex-wrap' : 'flex-col',
        className,
      )}
      {...props}
    >
      {label || description ? (
        <div className={cn('mb-1', orientation === 'horizontal' && 'w-full')}>
          {label ? (
            <p id={labelId} className="text-sm font-bold text-ink">
              {label}
            </p>
          ) : null}
          {description ? (
            <p id={descriptionId} className="mt-0.5 text-xs leading-snug text-ink-soft">
              {description}
            </p>
          ) : null}
        </div>
      ) : null}
      {children}
    </RadioGroup.Root>
  )
}

export const AnimeRadioGroupItem = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<typeof RadioGroup.Item>
>(function AnimeRadioGroupItem({ className, children, onClick, ...props }, ref) {
  const reduced = useReducedMotion()
  const fx = useFx()

  return (
    <RadioGroup.Item
      ref={ref}
      onClick={(event) => {
        onClick?.(event)
        if (reduced || event.defaultPrevented) return
        const el = event.currentTarget
        if (el.getAttribute('data-state') === 'checked') return
        fx.spawnFrom(el, { kind: 'chips', count: 5, power: 0.55, tone: 'accent' })
        fx.spawnFrom(el, { kind: 'ring', tone: 'accent', power: 0.7 })
        fx.spawnFrom(el, {
          kind: 'sfx',
          text: 'バチッ',
          tone: 'accent',
          offsetX: 34,
          offsetY: -18,
          scale: 0.56,
        })
      }}
      className={cn(
        'anime-radio-item group relative flex w-full items-start gap-3 overflow-hidden rounded-xl border-2 border-line bg-panel p-3.5 text-left text-sm shadow-manga-sm outline-none transition-colors data-[state=checked]:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="relative mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border-2 border-line bg-panel transition-colors group-data-[state=checked]:border-accent"
      >
        <RadioGroup.Indicator className="anime-radio-indicator absolute inset-0 grid place-items-center">
          <motion.span
            initial={reduced ? false : { scale: 0 }}
            animate={{ scale: 1 }}
            transition={
              reduced
                ? { duration: 0 }
                : { type: 'spring', stiffness: 660, damping: 24, mass: 0.6 }
            }
            className="anime-radio-dot block size-2.5 rounded-full bg-accent"
          />
        </RadioGroup.Indicator>
      </span>
      <span className="relative z-10 min-w-0 flex-1">{children}</span>
    </RadioGroup.Item>
  )
})

