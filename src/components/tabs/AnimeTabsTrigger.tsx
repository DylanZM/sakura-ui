import { useRef, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/cn'
import { useFx } from '@/lib/fx'
import { useTabsContext } from './context'
import { spawnTabFx } from './fx'

export interface AnimeTabsTriggerProps {
  value: string
  children: ReactNode
  disabled?: boolean
  className?: string
}

export function AnimeTabsTrigger({
  value: tabValue,
  children,
  disabled = false,
  className,
}: AnimeTabsTriggerProps) {
  const { value, setValue, baseId, effects } = useTabsContext()
  const ref = useRef<HTMLButtonElement>(null)
  const fx = useFx()
  const active = value === tabValue

  return (
    <button
      ref={ref}
      type="button"
      role="tab"
      id={`${baseId}-tab-${tabValue}`}
      aria-selected={active}
      aria-controls={`${baseId}-panel-${tabValue}`}
      tabIndex={active ? 0 : -1}
      disabled={disabled}
      data-value={tabValue}
      onClick={() => {
        if (disabled || active) return
        setValue(tabValue)
        if (effects) spawnTabFx(fx, ref.current)
      }}
      className={cn(
        'relative shrink-0 rounded-lg text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-40',
        active ? 'text-accent-ink' : 'text-ink-soft hover:text-ink',
        className,
      )}
    >
      {active ? (
        <motion.span
          layout
          layoutId={`${baseId}-indicator`}
          aria-hidden="true"
          className="absolute inset-0 rounded-lg border-2 border-line bg-accent"
          transition={{ type: 'spring', stiffness: 460, damping: 26, mass: 0.65 }}
        />
      ) : null}
      <span className="relative z-10 flex items-center justify-center gap-1.5 px-4 py-2">
        {children}
      </span>
    </button>
  )
}
