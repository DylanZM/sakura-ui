import * as Tooltip from '@radix-ui/react-tooltip'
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
    const fx = useFx()
    const reduced = useReducedMotion()
    const innerRef = useRef<HTMLDivElement | null>(null)

    const setRefs = (node: HTMLDivElement | null) => {
      innerRef.current = node
      if (typeof ref === 'function') ref(node)
      else if (ref) (ref as MutableRefObject<HTMLDivElement | null>).current = node
    }

    useEffect(() => {
      const el = innerRef.current
      if (!el || reduced) return
      const rect = el.getBoundingClientRect()
      fx.spawn({
        kind: 'chips',
        x: rect.left + rect.width / 2,
        y: rect.top,
        count: 4,
        power: 0.45,
        tone: 'accent',
      })
      fx.spawn({
        kind: 'sfx',
        x: rect.right + 18,
        y: rect.top - 4,
        text: 'ピョコッ',
        tone: 'accent',
        scale: 0.46,
      })
    }, [fx, reduced])

    return (
      <Tooltip.Portal>
        <Tooltip.Content
          ref={setRefs}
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

