import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type AnimeCardVariant = 'panel' | 'flat' | 'accent'

export interface AnimeCardProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  title?: ReactNode
  description?: ReactNode
  footer?: ReactNode
  variant?: AnimeCardVariant
  interactive?: boolean
  children?: ReactNode
}

const variants: Record<AnimeCardVariant, string> = {
  panel: 'bg-panel',
  flat: 'bg-paper-2',
  accent: 'bg-accent-soft',
}

export const AnimeCard = forwardRef<HTMLDivElement, AnimeCardProps>(function AnimeCard(
  {
    title,
    description,
    footer,
    variant = 'panel',
    interactive = false,
    className,
    children,
    ...props
  },
  ref,
) {
  return (
    <div
      ref={ref}
      data-interactive={interactive}
      className={cn(
        'anime-card relative overflow-hidden rounded-2xl border-2 border-line p-5 text-ink shadow-manga',
        variants[variant],
        interactive && 'cursor-pointer',
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="anime-stamp pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-accent"
      />

      {title || description ? (
        <div className="mb-3">
          {title ? <h3 className="manga-title text-xl leading-tight">{title}</h3> : null}
          {description ? (
            <p className="mt-1 text-sm leading-snug text-ink-soft">{description}</p>
          ) : null}
        </div>
      ) : null}

      {children ? <div className="text-sm leading-relaxed">{children}</div> : null}

      {footer ? (
        <div className="mt-4 border-t-2 border-line pt-3 text-sm">{footer}</div>
      ) : null}
    </div>
  )
})
