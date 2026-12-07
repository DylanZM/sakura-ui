import {
  createContext,
  useContext,
  useState,
  type ButtonHTMLAttributes,
  type ReactNode,
} from 'react'
import { cn } from '@/lib/cn'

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
        className={cn(
          'anime-accordion-item overflow-hidden rounded-2xl border-2 border-line bg-panel shadow-manga-sm transition-shadow',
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

  const toggle = () => {
    accordion.setValue(item.open ? null : item.value)
  }

  return (
    <button
      type="button"
      aria-expanded={item.open}
      onClick={toggle}
      className={cn(
        'flex w-full items-center justify-between gap-3 px-4 py-3 text-left font-bold text-ink transition-colors hover:bg-paper-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        data-open={item.open}
        className="anime-accordion-arrow grid size-6 place-items-center rounded-lg border-2 border-line bg-accent text-accent-ink shadow-manga-sm"
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </span>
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
        <div className="pb-4 text-sm leading-relaxed text-ink-soft">{children}</div>
      </div>
    </div>
  )
}

export { AnimeAccordionRoot, AnimeAccordionItem, AnimeAccordionTrigger, AnimeAccordionContent }
