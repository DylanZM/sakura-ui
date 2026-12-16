import { useState, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type AnimeAvatarSize = 'sm' | 'md' | 'lg' | 'xl'

const sizes: Record<AnimeAvatarSize, string> = {
  sm: 'size-8 text-xs',
  md: 'size-10 text-sm',
  lg: 'size-14 text-base',
  xl: 'size-20 text-lg',
}

export interface AnimeAvatarProps extends Omit<ComponentPropsWithoutRef<'span'>, 'children'> {
  src?: string
  alt?: string
  fallback?: ReactNode
  size?: AnimeAvatarSize
  status?: 'online' | 'offline' | 'busy'
}

export function AnimeAvatar({
  src,
  alt = '',
  fallback,
  size = 'md',
  status,
  className,
  ...props
}: AnimeAvatarProps) {
  const [failed, setFailed] = useState(false)
  const showImage = Boolean(src) && !failed

  return (
    <span
      className={cn(
        'anime-avatar relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-line bg-panel font-bold text-ink shadow-manga-sm',
        sizes[size],
        className,
      )}
      {...props}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt}
          className="anime-avatar-image size-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="jp grid size-full place-items-center bg-accent-soft text-ink">
          {fallback ?? alt?.slice(0, 2).toUpperCase() ?? '?'}
        </span>
      )}

      {status ? (
        <span
          aria-hidden="true"
          data-status={status}
          className={cn(
            'anime-avatar-status absolute bottom-0 right-0 size-3 rounded-full border-2 border-panel',
            status === 'online' && 'bg-gold',
            status === 'busy' && 'bg-beni',
            status === 'offline' && 'bg-ink-soft',
          )}
        />
      ) : null}
    </span>
  )
}
