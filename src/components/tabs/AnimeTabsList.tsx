import { useRef, type KeyboardEvent, type ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { useFx } from '@/lib/fx'
import { useTabsContext } from './context'
import { spawnTabFx } from './fx'

export interface AnimeTabsListProps {
  label: string
  children: ReactNode
  className?: string
}

export function AnimeTabsList({ label, children, className }: AnimeTabsListProps) {
  const { value, setValue, effects } = useTabsContext()
  const listRef = useRef<HTMLDivElement>(null)
  const fx = useFx()

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return

    const tabs = Array.from(
      listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])') ?? [],
    )
    if (tabs.length === 0) return

    const currentIndex = tabs.findIndex((tab) => tab.dataset.value === value)
    let nextIndex = currentIndex

    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length
    if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length
    if (event.key === 'Home') nextIndex = 0
    if (event.key === 'End') nextIndex = tabs.length - 1

    event.preventDefault()
    const next = tabs[nextIndex]
    next.focus()
    const nextValue = next.dataset.value
    if (nextValue && nextValue !== value) {
      setValue(nextValue)
      if (effects) spawnTabFx(fx, next)
    }
  }

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={cn(
        'no-scrollbar relative inline-flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-xl border-2 border-line bg-panel p-1 shadow-manga',
        className,
      )}
    >
      {children}
    </div>
  )
}
