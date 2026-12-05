import { AnimatePresence } from 'motion/react'
import { cn } from '@/lib/cn'
import type { AnimeToastItem, AnimeToastPlacement } from './context'
import { AnimeToastCard } from './AnimeToastCard'

export interface AnimeToastViewportProps {
  items: AnimeToastItem[]
  placement: AnimeToastPlacement
  onDismiss: (id: string) => void
}

const placements: Record<AnimeToastPlacement, string> = {
  'bottom-right': 'bottom-4 right-4 items-end',
  'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2 items-center',
  'top-right': 'top-4 right-4 items-end',
}

export function AnimeToastViewport({ items, placement, onDismiss }: AnimeToastViewportProps) {
  const ordered = placement === 'top-right' ? [...items].reverse() : items

  return (
    <div
      aria-live="polite"
      aria-label="Notificaciones"
      className={cn(
        'pointer-events-none fixed z-[var(--z-toast)] flex w-[min(92vw,23rem)] flex-col gap-3',
        placements[placement],
      )}
    >
      <AnimatePresence initial={false} mode="popLayout">
        {ordered.map((item) => (
          <AnimeToastCard key={item.id} item={item} onDismiss={onDismiss} />
        ))}
      </AnimatePresence>
    </div>
  )
}
