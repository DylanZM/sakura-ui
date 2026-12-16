import * as Dialog from '@radix-ui/react-dialog'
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
import { XIcon } from '@/lib/icons'
import { useReducedMotion } from '@/lib/reduced-motion'

export type AnimeSheetProps = ComponentPropsWithoutRef<typeof Dialog.Root>

export function AnimeSheetRoot(props: AnimeSheetProps) {
  return <Dialog.Root {...props} />
}

export const AnimeSheetTrigger = Dialog.Trigger
export const AnimeSheetClose = Dialog.Close
export const AnimeSheetPortal = Dialog.Portal

export const AnimeSheetOverlay = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof Dialog.Overlay>
>(function AnimeSheetOverlay({ className, ...props }, ref) {
  return (
    <Dialog.Overlay
      ref={ref}
      className={cn(
        'anime-overlay fixed inset-0 z-[var(--z-overlay)] bg-overlay backdrop-blur-[2px]',
        className,
      )}
      {...props}
    />
  )
})

export type AnimeSheetSide = 'right' | 'left' | 'bottom'

const sideClasses: Record<AnimeSheetSide, string> = {
  right:
    'inset-y-0 right-0 h-full w-[min(92vw,26rem)] rounded-l-2xl border-y-0 border-r-0',
  left:
    'inset-y-0 left-0 h-full w-[min(92vw,26rem)] rounded-r-2xl border-y-0 border-l-0',
  bottom:
    'inset-x-0 bottom-0 max-h-[85vh] w-full rounded-t-2xl border-b-0',
}

export interface AnimeSheetContentProps
  extends Omit<ComponentPropsWithoutRef<typeof Dialog.Content>, 'title'> {
  title?: ReactNode
  description?: ReactNode
  side?: AnimeSheetSide
  showClose?: boolean
  overlayClassName?: string
}

export const AnimeSheetContent = forwardRef<HTMLDivElement, AnimeSheetContentProps>(
  function AnimeSheetContent(
    {
      title,
      description,
      side = 'right',
      showClose = true,
      overlayClassName,
      className,
      children,
      ...props
    },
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
      const bottom = side === 'bottom'
      fx.spawn({
        kind: 'lines',
        x: rect.left + rect.width / 2,
        y: bottom ? rect.top + 22 : rect.top + rect.height / 2,
        count: 10,
        scale: 0.9,
        tone: 'ink',
      })
      fx.spawn({
        kind: 'puff',
        x: bottom ? rect.left + 24 : rect.left + 20,
        y: bottom ? rect.top + 12 : rect.bottom - 24,
        count: 4,
        tone: 'lavender',
        power: 0.7,
      })
      fx.spawn({
        kind: 'sfx',
        x: bottom ? rect.left + rect.width / 2 + 40 : rect.left + 60,
        y: bottom ? rect.top - 14 : rect.top + 32,
        text: 'シュバッ',
        tone: 'accent',
        scale: 0.66,
      })

      return () => {
        const captured = rectRef.current
        if (!captured) return
        fx.spawn({
          kind: 'donut',
          x: captured.left + captured.width / 2,
          y: captured.top + captured.height / 2,
          tone: 'lavender',
          scale: 0.85,
        })
        fx.spawn({
          kind: 'sfx',
          x: captured.left + captured.width / 2,
          y: captured.top + 28,
          text: 'ヒュッ',
          scale: 0.58,
        })
      }
    }, [fx, reduced, side])

    return (
      <Dialog.Portal>
        <AnimeSheetOverlay className={overlayClassName} />
        <Dialog.Content
          ref={setRefs}
          data-side={side}
          className={cn(
            'anime-sheet-content no-scrollbar fixed z-[var(--z-sheet)] overflow-y-auto border-2 border-line bg-panel p-5 text-ink shadow-manga-lg focus:outline-none sm:p-6',
            showClose && 'pr-14 sm:pr-16',
            sideClasses[side],
            className,
          )}
          {...props}
        >
          <span
            aria-hidden="true"
            className="anime-stamp pointer-events-none absolute inset-x-0 top-0 h-1.5 rounded-t-2xl bg-accent"
          />
          <span
            aria-hidden="true"
            className="anime-sheet-lines halftone pointer-events-none absolute inset-0"
          />
          {title ? (
            <Dialog.Title className="anime-title-in manga-title text-2xl">{title}</Dialog.Title>
          ) : null}
          {description ? (
            <Dialog.Description className="anime-title-in mt-1.5 text-sm leading-snug text-ink-soft">
              {description}
            </Dialog.Description>
          ) : null}
          <div className={cn(title || description ? 'mt-4' : undefined)}>{children}</div>
          {showClose ? (
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close sheet"
                className="absolute right-3 top-3 grid size-8 place-items-center rounded-lg border-2 border-line bg-panel text-ink transition-colors hover:bg-accent hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <XIcon className="size-4" />
              </button>
            </Dialog.Close>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    )
  },
)

export const AnimeSheetTitle = forwardRef<
  HTMLHeadingElement,
  ComponentPropsWithoutRef<typeof Dialog.Title>
>(function AnimeSheetTitle({ className, ...props }, ref) {
  return (
    <Dialog.Title
      ref={ref}
      className={cn('anime-title-in manga-title text-2xl', className)}
      {...props}
    />
  )
})

export const AnimeSheetDescription = forwardRef<
  HTMLParagraphElement,
  ComponentPropsWithoutRef<typeof Dialog.Description>
>(function AnimeSheetDescription({ className, ...props }, ref) {
  return (
    <Dialog.Description
      ref={ref}
      className={cn('anime-title-in mt-1.5 text-sm leading-snug text-ink-soft', className)}
      {...props}
    />
  )
})

