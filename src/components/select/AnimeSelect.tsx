import * as Select from '@radix-ui/react-select'
import { motion } from 'motion/react'
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react'
import { cn } from '@/lib/cn'
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from '@/lib/icons'
import { useReducedMotion } from '@/lib/reduced-motion'

export type AnimeSelectProps = ComponentPropsWithoutRef<typeof Select.Root>

export function AnimeSelectRoot(props: AnimeSelectProps) {
  return <Select.Root {...props} />
}

export interface AnimeSelectTriggerProps
  extends ComponentPropsWithoutRef<typeof Select.Trigger> {
  placeholder?: ReactNode
}

export const AnimeSelectTrigger = forwardRef<HTMLButtonElement, AnimeSelectTriggerProps>(
  function AnimeSelectTrigger({ placeholder, className, children, ...props }, ref) {
    return (
      <Select.Trigger
        ref={ref}
        className={cn(
          'group inline-flex h-11 w-full items-center justify-between gap-3 rounded-xl border-2 border-line bg-panel px-3.5 text-left text-sm font-semibold text-ink shadow-manga-sm outline-none transition-[background-color,border-color,box-shadow] hover:bg-paper-2/50 focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 data-[state=open]:border-accent data-[state=open]:bg-paper-2/50 data-[state=open]:shadow-manga',
          className,
        )}
        {...props}
      >
        {children ?? (
          <Select.Value
            placeholder={placeholder}
            className="data-[placeholder]:text-ink-soft/70"
          />
        )}
        <Select.Icon asChild>
          <ChevronDownIcon className="size-4 shrink-0 text-ink-soft transition-transform duration-150 group-data-[state=open]:rotate-180" />
        </Select.Icon>
      </Select.Trigger>
    )
  },
)

export interface AnimeSelectContentProps
  extends ComponentPropsWithoutRef<typeof Select.Content> {
  children?: ReactNode
}

export const AnimeSelectContent = forwardRef<HTMLDivElement, AnimeSelectContentProps>(
  function AnimeSelectContent({ className, children, ...props }, ref) {
    return (
      <Select.Portal>
        <Select.Content
          ref={ref}
          position="popper"
          sideOffset={6}
          className={cn(
            'anime-select-content z-[var(--z-popover)] max-h-[min(20rem,var(--radix-select-content-available-height))] min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-xl border-2 border-line bg-panel p-1 text-ink shadow-manga',
            className,
          )}
          {...props}
        >
          <Select.ScrollUpButton className="flex h-6 items-center justify-center text-ink-soft">
            <ChevronUpIcon className="size-3.5" />
          </Select.ScrollUpButton>
          <Select.Viewport className="p-0.5">{children}</Select.Viewport>
          <Select.ScrollDownButton className="flex h-6 items-center justify-center text-ink-soft">
            <ChevronDownIcon className="size-3.5" />
          </Select.ScrollDownButton>
        </Select.Content>
      </Select.Portal>
    )
  },
)

export const AnimeSelectItem = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof Select.Item>
>(function AnimeSelectItem({ className, children, ...props }, ref) {
  const reduced = useReducedMotion()

  return (
    <Select.Item
      ref={ref}
      className={cn(
        'anime-select-item relative flex cursor-pointer select-none items-center gap-2 rounded-lg py-2 pl-3 pr-9 text-sm font-semibold text-ink outline-none transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-40 data-[highlighted]:bg-accent data-[highlighted]:text-accent-ink',
        className,
      )}
      {...props}
    >
      <Select.ItemText>{children}</Select.ItemText>
      <Select.ItemIndicator className="absolute right-2.5">
        <motion.span
          initial={reduced ? false : { opacity: 0, scale: 0.4, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={
            reduced
              ? { duration: 0 }
              : { type: 'spring', stiffness: 620, damping: 26, mass: 0.5 }
          }
          className="block"
        >
          <CheckIcon className="size-4" />
        </motion.span>
      </Select.ItemIndicator>
    </Select.Item>
  )
})

export const AnimeSelectGroup = Select.Group
export const AnimeSelectLabel = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof Select.Label>
>(function AnimeSelectLabel({ className, ...props }, ref) {
  return (
    <Select.Label
      ref={ref}
      className={cn(
        'px-2 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-soft',
        className,
      )}
      {...props}
    />
  )
})

export const AnimeSelectSeparator = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof Select.Separator>
>(function AnimeSelectSeparator({ className, ...props }, ref) {
  return (
    <Select.Separator
      ref={ref}
      className={cn('my-1 h-px bg-line/30', className)}
      {...props}
    />
  )
})

