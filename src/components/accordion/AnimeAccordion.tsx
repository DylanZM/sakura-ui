import {
  createContext,
  useContext,
  useState,
  type ButtonHTMLAttributes,
  type ReactNode,
} from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/cn'
import { useFx } from '@/lib/fx'
import { useReducedMotion } from '@/lib/reduced-motion'

interface AccordionContextValue {
  value: string | null
  setValue: (next: string | null) => void
}

const AccordionContext = createContext<AccordionContextValue | null>(null)

interface ItemContextValue {
  value: string
  open: boolean
}

const ItemContext = createContext<ItemContextValue | null>(null)

function useAccordion() {
  const ctx = useContext(AccordionContext)
  if (!ctx) throw new Error('AnimeAccordion components must be used within AnimeAccordion')
  return ctx
}

function useItem() {
  const ctx = useContext(ItemContext)
  if (!ctx) throw new Error('AnimeAccordion.Item must be used within AnimeAccordion')
  return ctx
}

export interface AnimeAccordionProps {
  defaultValue?: string
  value?: string
  onValueChange?: (value: string | null) => void
  className?: string
  children?: ReactNode
}

function AnimeAccordionRoot({
  defaultValue,
  value: controlledValue,
  onValueChange,
  className,
  children,
}: AnimeAccordionProps) {
  const [internal, setInternal] = useState<string | null>(defaultValue ?? null)
  const isControlled = controlledValue !== undefined
  const value = isControlled ? (controlledValue ?? null) : internal

  const setValue = (next: string | null) => {
    if (!isControlled) setInternal(next)
    onValueChange?.(next)
  }

  return (
    <AccordionContext.Provider value={{ value, setValue }}>
      <div className={cn('flex flex-col gap-3', className)}>{children}</div>
    </AccordionContext.Provider>
  )
}

export interface AnimeAccordionItemProps {
  value: string
  className?: string
  children?: ReactNode
}

function AnimeAccordionItem({ value, className, children }: AnimeAccordionItemProps) {
  const accordion = useAccordion()
  const open = accordion.value === value

  return (
    <ItemContext.Provider value={{ value, open }}>
      <div
        data-open={open}
        data-anime-accordion-item=""
        className={cn(
          'anime-accordion-item overflow-hidden rounded-2xl border-2 border-line bg-panel shadow-manga-sm',
          open && 'shadow-manga',
          className,
        )}
      >
        {children}
      </div>
    </ItemContext.Provider>
  )
}

export interface AnimeAccordionTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode
}

function AnimeAccordionTrigger({ className, children, ...props }: AnimeAccordionTriggerProps) {
  const accordion = useAccordion()
  const item = useItem()
  const fx = useFx()
  const reduced = useReducedMotion()

  const toggle = (trigger: HTMLButtonElement) => {
    const opening = !item.open
    const itemEl = trigger.closest('[data-anime-accordion-item]')
    accordion.setValue(opening ? item.value : null)
    if (reduced) return
    if (opening) {
      fx.spawnFrom(itemEl ?? trigger, { kind: 'ribbons', tone: 'lavender', power: 0.85 })
      fx.spawnFrom(itemEl ?? trigger, { kind: 'lines', angle: 0, count: 4, scale: 0.55, power: 1.4, tone: 'ink' })
      fx.spawnFrom(itemEl ?? trigger, { kind: 'lines', angle: Math.PI, count: 4, scale: 0.55, power: 1.4, tone: 'ink' })
      fx.spawnFrom(trigger, { kind: 'wedge', count: 3, angle: -Math.PI / 2, power: 1.2, tone: 'accent' })
      fx.spawnFrom(trigger, { kind: 'puff', count: 4, tone: 'lavender', power: 0.7 })
      fx.spawnFrom(trigger, {
        kind: 'sfx',
        text: 'バサッ',
        tone: 'accent',
        offsetX: 84,
        offsetY: -18,
        scale: 0.68,
      })
    } else {
      fx.spawnFrom(trigger, { kind: 'donut', tone: 'lavender', offsetY: 6, scale: 0.85 })
      fx.spawnFrom(trigger, { kind: 'ring', tone: 'accent', power: 0.7 })
      fx.spawnFrom(trigger, {
        kind: 'sfx',
        text: 'パタン',
        tone: 'accent',
        offsetX: 84,
        offsetY: -18,
        scale: 0.62,
      })
    }
  }

  return (
    <button
      type="button"
      data-open={item.open}
      aria-expanded={item.open}
      onClick={(event) => toggle(event.currentTarget)}
      className={cn(
        'anime-accordion-trigger flex w-full items-center justify-between gap-3 px-4 py-3 text-left font-bold text-ink transition-[background-color,transform] hover:bg-paper-2 active:scale-[0.995] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      <motion.span
        aria-hidden="true"
        data-open={item.open}
        animate={reduced ? undefined : { rotate: item.open ? 180 : 0, scale: item.open ? 1.08 : 1 }}
        whileTap={reduced ? undefined : { scale: 0.86 }}
        transition={{ type: 'spring', stiffness: 480, damping: 16, mass: 0.6 }}
        className="anime-accordion-arrow grid size-6 shrink-0 place-items-center rounded-lg border-2 border-line bg-accent text-accent-ink shadow-manga-sm"
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </motion.span>
    </button>
  )
}

export interface AnimeAccordionContentProps {
  className?: string
  children?: ReactNode
}

function AnimeAccordionContent({ className, children }: AnimeAccordionContentProps) {
  const item = useItem()

  return (
    <div
      data-open={item.open}
      className={cn('anime-accordion-content px-4', className)}
    >
      <div className="anime-accordion-inner">
        <div className="anime-accordion-body relative pb-4 text-sm leading-relaxed text-ink-soft">{children}</div>
      </div>
    </div>
  )
}

export { AnimeAccordionRoot, AnimeAccordionItem, AnimeAccordionTrigger, AnimeAccordionContent }
