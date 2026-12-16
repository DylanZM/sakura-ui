import * as Popover from '@radix-ui/react-popover'
import {
  forwardRef,
  useEffect,
  useRef,
  type ComponentPropsWithoutRef,
  type MutableRefObject,
  type ReactNode,
} from 'react'
import { cn } from '@/lib/cn'
import { useFx } from '@/lib/fx'
import { useReducedMotion } from '@/lib/reduced-motion'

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
    const fx = useFx()
    const reduced = useReducedMotion()
    const innerRef = useRef<HTMLDivElement | null>(null)
    const rectRef = useRef<DOMRect | null>(null)

    const setRefs = (node: HTMLDivElement | null) => {
      innerRef.current = node
      if (typeof ref === 'function') ref(node)
      else if (ref) (ref as MutableRefObject<HTMLDivElement | null>).current = node
    }

    useEffect(() => {
      const el = innerRef.current
      if (!el || reduced) return
      const rect = el.getBoundingClientRect()
      rectRef.current = rect
      fx.spawn({
        kind: 'puff',
        x: rect.left + 10,
        y: rect.top + 12,
        count: 4,
        tone: 'lavender',
        power: 0.6,
      })
      fx.spawn({
        kind: 'puff',
        x: rect.right - 10,
        y: rect.top + 12,
        count: 4,
        tone: 'lavender',
        power: 0.6,
      })
      fx.spawn({
        kind: 'donut',
        x: rect.left + rect.width / 2,
        y: rect.top + 4,
        tone: 'lavender',
        scale: 0.72,
      })
      fx.spawn({
        kind: 'sfx',
        x: rect.left + rect.width / 2 + 28,
        y: rect.top - 12,
        text: 'シュルル',
        tone: 'accent',
        scale: 0.64,
      })

      return () => {
        const captured = rectRef.current
        if (!captured) return
        fx.spawn({
          kind: 'ring',
          x: captured.left + captured.width / 2,
          y: captured.top + 12,
          tone: 'accent',
          power: 0.7,
        })
        fx.spawn({
          kind: 'sfx',
          x: captured.left + captured.width / 2 + 22,
          y: captured.top + 24,
          text: 'シュッ',
          scale: 0.58,
        })
      }
    }, [fx, reduced])

    return (
      <Popover.Portal>
        <Popover.Content
          ref={setRefs}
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
          <div className="anime-popover-scroll relative">
            {children}
            <span aria-hidden="true" className="anime-popover-roller" />
          </div>
          {showArrow ? <Popover.Arrow className="fill-panel" width={12} height={6} /> : null}
        </Popover.Content>
      </Popover.Portal>
    )
  },
)

