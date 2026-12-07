import * as Dialog from '@radix-ui/react-dialog'
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react'
import { cn } from '@/lib/cn'
import { XIcon } from '@/lib/icons'

export type AnimeDialogProps = ComponentPropsWithoutRef<typeof Dialog.Root>

export function AnimeDialogRoot(props: AnimeDialogProps) {
  return <Dialog.Root {...props} />
}

export const AnimeDialogTrigger = Dialog.Trigger
export const AnimeDialogClose = Dialog.Close
export const AnimeDialogPortal = Dialog.Portal

export const AnimeDialogOverlay = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof Dialog.Overlay>
>(function AnimeDialogOverlay({ className, ...props }, ref) {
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

const sizes = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
} as const

export type AnimeDialogSize = keyof typeof sizes

export interface AnimeDialogContentProps
  extends Omit<ComponentPropsWithoutRef<typeof Dialog.Content>, 'title'> {
  title?: ReactNode
  description?: ReactNode
  size?: AnimeDialogSize
  showClose?: boolean
  overlayClassName?: string
}

export const AnimeDialogContent = forwardRef<HTMLDivElement, AnimeDialogContentProps>(
  function AnimeDialogContent(
    {
      title,
      description,
      size = 'md',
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
        <AnimeDialogOverlay className={overlayClassName} />
        <Dialog.Content
          ref={ref}
          data-size={size}
          className={cn(
            'anime-dialog-content no-scrollbar fixed left-1/2 top-1/2 z-[var(--z-dialog)] max-h-[min(85vh,42rem)] w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border-2 border-line bg-panel p-5 text-ink shadow-manga-lg focus:outline-none sm:p-6',
            showClose && 'pr-14 sm:pr-16',
            sizes[size],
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
            className="anime-dialog-lines halftone pointer-events-none absolute inset-0 rounded-2xl"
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
                aria-label="Close dialog"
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

export const AnimeDialogTitle = forwardRef<
  HTMLHeadingElement,
  ComponentPropsWithoutRef<typeof Dialog.Title>
>(function AnimeDialogTitle({ className, ...props }, ref) {
  return (
    <Dialog.Title
      ref={ref}
      className={cn('anime-title-in manga-title text-2xl', className)}
      {...props}
    />
  )
})

export const AnimeDialogDescription = forwardRef<
  HTMLParagraphElement,
  ComponentPropsWithoutRef<typeof Dialog.Description>
>(function AnimeDialogDescription({ className, ...props }, ref) {
  return (
    <Dialog.Description
      ref={ref}
      className={cn('anime-title-in mt-1.5 text-sm leading-snug text-ink-soft', className)}
      {...props}
    />
  )
})

