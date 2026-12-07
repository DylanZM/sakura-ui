import * as Tooltip from '@radix-ui/react-tooltip'
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react'
import { cn } from '@/lib/cn'

export interface AnimeTooltipProps
  extends ComponentPropsWithoutRef<typeof Tooltip.Root> {
  delayDuration?: number
}

export function AnimeTooltipRoot({
  delayDuration = 250,
  children,
  ...props
}: AnimeTooltipProps) {
  return (
    <Tooltip.Provider delayDuration={delayDuration} skipDelayDuration={100}>
      <Tooltip.Root {...props}>{children}</Tooltip.Root>
    </Tooltip.Provider>
  )
}

export const AnimeTooltipProvider = Tooltip.Provider
export const AnimeTooltipTrigger = Tooltip.Trigger
export const AnimeTooltipPortal = Tooltip.Portal
export const AnimeTooltipArrow = Tooltip.Arrow

export interface AnimeTooltipContentProps
  extends ComponentPropsWithoutRef<typeof Tooltip.Content> {
  children?: ReactNode
  showArrow?: boolean
}

export const AnimeTooltipContent = forwardRef<HTMLDivElement, AnimeTooltipContentProps>(
  function AnimeTooltipContent(
    { className, children, showArrow = true, ...props },
    ref,
  ) {
    return (
      <Tooltip.Portal>
        <Tooltip.Content
          ref={ref}
          sideOffset={8}
          className={cn(
            'anime-tooltip-content relative z-[var(--z-tooltip)] max-w-xs rounded-lg border-2 border-white/15 bg-code px-2.5 py-1.5 text-xs font-semibold leading-snug text-code-ink shadow-manga-sm',
            className,
          )}
          {...props}
        >
          <span
            aria-hidden="true"
            className="absolute inset-x-2 top-0 h-0.5 rounded-full bg-accent/70"
          />
          {children}
          {showArrow ? <Tooltip.Arrow className="fill-code" width={10} height={5} /> : null}
        </Tooltip.Content>
      </Tooltip.Portal>
    )
  },
)

