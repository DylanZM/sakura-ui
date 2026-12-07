import * as Dialog from '@radix-ui/react-dialog'
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react'
import { cn } from '@/lib/cn'
import { XIcon } from '@/lib/icons'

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
    return (
      <Dialog.Portal>
        <AnimeSheetOverlay className={overlayClassName} />
        <Dialog.Content
          ref={ref}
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
          <span
            aria-hidden="true"
            className="anime-sheet-smoke pointer-events-none absolute inset-0 overflow-hidden"
          >
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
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

