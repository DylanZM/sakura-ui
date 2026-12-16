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
      const cx = rect.left + rect.width / 2
      const top = rect.top
      const bottom = rect.bottom

      // Beat 1: angled 3D drop with a tall vertical smear (ヒュン).
      fx.spawn({
        kind: 'lines',
        x: cx,
        y: top + rect.height * 0.3,
        count: 18,
        angle: -Math.PI / 2,
        power: 2.2,
        scale: 1.25,
        tone: 'ink',
      })
      fx.spawn({
        kind: 'wedge',
        x: cx,
        y: top + rect.height * 0.18,
        count: 4,
        angle: Math.PI / 2,
        power: 1.7,
        tone: 'lavender',
        scale: 1.05,
      })
      fx.spawn({
        kind: 'sfx',
        x: cx - rect.width * 0.28,
        y: top - 26,
        text: 'ヒュン',
        tone: 'ink',
        scale: 0.82,
      })

      // Beat 2: ground slam at 145ms — pancake squash, smoke plumes, bolts, cubes, ズドン.
      const slam = window.setTimeout(() => {
        fx.spawn({
          kind: 'smoke',
          x: cx,
          y: bottom,
          width: rect.width,
          count: 2,
          tone: 'paper',
          power: 1.25,
        })
        fx.spawn({ kind: 'puff', x: rect.left + 4, y: bottom, count: 6, tone: 'paper', power: 1.05 })
        fx.spawn({
          kind: 'puff',
          x: rect.right - 4,
          y: bottom,
          count: 6,
          tone: 'paper',
          power: 1.05,
        })
        fx.spawn({
          kind: 'bolt',
          x: rect.left - 4,
          y: bottom - 30,
          angle: -Math.PI * 0.72,
          tone: 'accent',
          power: 1.15,
          scale: 1,
        })
        fx.spawn({
          kind: 'bolt',
          x: rect.right + 4,
          y: bottom - 30,
          angle: -Math.PI * 0.28,
          tone: 'accent',
          power: 1.15,
          scale: 1,
        })
        fx.spawn({
          kind: 'cubes',
          x: rect.left + rect.width * 0.26,
          y: bottom - 8,
          count: 4,
          angle: -Math.PI * 0.76,
          tone: 'accent',
          power: 1.15,
          scale: 0.9,
        })
        fx.spawn({
          kind: 'cubes',
          x: rect.left + rect.width * 0.74,
          y: bottom - 8,
          count: 4,
          angle: -Math.PI * 0.24,
          tone: 'sakura',
          power: 1.15,
          scale: 0.9,
        })
        fx.spawn({
          kind: 'burst',
          x: cx,
          y: bottom - rect.height * 0.3,
          count: 10,
          tone: 'accent',
          power: 1.7,
          scale: 1.25,
        })
        fx.spawn({
          kind: 'ring',
          x: cx,
          y: bottom,
          tone: 'accent',
          power: 1,
        })
        fx.spawn({
          kind: 'flash',
          x: cx,
          y: bottom - rect.height * 0.34,
          tone: 'accent',
          scale: 1.1,
        })
        fx.spawn({
          kind: 'sfx',
          x: cx,
          y: top - 34,
          text: 'ズドン',
          tone: 'accent',
          scale: 0.96,
        })
      }, 145)

      return () => {
        window.clearTimeout(slam)
        const captured = rectRef.current
        if (!captured) return
        const ccx = captured.left + captured.width / 2
        const cBottom = captured.bottom
        // Zip dismiss: rising 3D blade with a vortex tail and floor cloud ring (シュッ).
        fx.spawn({
          kind: 'donut',
          x: ccx,
          y: cBottom + 6,
          tone: 'accent',
          scale: 1.05,
        })
        fx.spawn({ kind: 'puff', x: captured.left + 6, y: cBottom, count: 4, tone: 'paper', power: 0.8 })
        fx.spawn({
          kind: 'puff',
          x: captured.right - 6,
          y: cBottom,
          count: 4,
          tone: 'paper',
          power: 0.8,
        })
        fx.spawn({
          kind: 'lines',
          x: ccx,
          y: captured.top + captured.height * 0.55,
          count: 12,
          angle: -Math.PI / 2,
          power: 2.1,
          scale: 1.15,
          tone: 'ink',
        })
        fx.spawn({
          kind: 'slash',
          x: ccx,
          y: captured.top + captured.height * 0.4,
          count: 2,
          angle: -Math.PI / 2,
          tone: 'accent',
          power: 1.5,
          scale: 1.15,
        })
        fx.spawn({
          kind: 'wedge',
          x: ccx,
          y: captured.top + captured.height * 0.35,
          count: 4,
          angle: -Math.PI / 2,
          power: 2,
          tone: 'lavender',
          scale: 1,
        })
        fx.spawn({
          kind: 'sfx',
          x: ccx + 28,
          y: captured.top - 8,
          text: 'シュッ',
          tone: 'ink',
          scale: 0.72,
        })
      }
    }, [fx, reduced])

    return (
      <Dialog.Portal>
        <AnimeDialogOverlay className={overlayClassName} />
        <Dialog.Content
          ref={setRefs}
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
          <div className="anime-dialog-inner relative">
            {title ? (
              <Dialog.Title className="anime-title-in manga-title text-2xl">{title}</Dialog.Title>
            ) : null}
            {description ? (
              <Dialog.Description className="anime-title-in mt-1.5 text-sm leading-snug text-ink-soft">
                {description}
              </Dialog.Description>
            ) : null}
            <div className={cn(title || description ? 'mt-4' : undefined)}>{children}</div>
          </div>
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

