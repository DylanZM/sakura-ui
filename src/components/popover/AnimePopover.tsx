import * as Popover from '@radix-ui/react-popover'
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react'
import { cn } from '@/lib/cn'

export type AnimePopoverProps = ComponentPropsWithoutRef<typeof Popover.Root>

export function AnimePopoverRoot(props: AnimePopoverProps) {
  return <Popover.Root {...props} />
}

export const AnimePopoverTrigger = Popover.Trigger
export const AnimePopoverClose = Popover.Close
export const AnimePopoverAnchor = Popover.Anchor
export const AnimePopoverPortal = Popover.Portal
export const AnimePopoverArrow = Popover.Arrow

export interface AnimePopoverContentProps
  extends ComponentPropsWithoutRef<typeof Popover.Content> {
  children?: ReactNode
  showArrow?: boolean
}

export const AnimePopoverContent = forwardRef<HTMLDivElement, AnimePopoverContentProps>(
  function AnimePopoverContent(
    { className, children, showArrow = true, ...props },
    ref,
  ) {
    return (
      <Popover.Portal>
        <Popover.Content
          ref={ref}
          align="end"
          sideOffset={8}
          className={cn(
            'anime-popover-content relative z-[var(--z-popover)] w-72 max-w-[calc(100vw-2rem)] rounded-xl border-2 border-line bg-panel p-4 text-ink shadow-manga focus:outline-none',
            className,
          )}
          {...props}
        >
          <span
            aria-hidden="true"
            className="anime-stamp pointer-events-none absolute inset-x-4 top-0 h-1 rounded-full bg-accent"
          />
          <span
            aria-hidden="true"
            className="anime-popover-lines speedlines pointer-events-none absolute inset-0 rounded-xl"
          />
          {children}
          {showArrow ? <Popover.Arrow className="fill-panel" width={12} height={6} /> : null}
        </Popover.Content>
      </Popover.Portal>
    )
  },
)

