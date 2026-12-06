import { AnimatePresence, motion } from 'motion/react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { useTabsContext } from './context'

export interface AnimeTabsContentProps {
  value: string
  children: ReactNode
  className?: string
  animate?: boolean
  /** Keep the panel mounted while inactive so switching is instant. */
  keepMounted?: boolean
}

export function AnimeTabsContent({
  value: tabValue,
  children,
  className,
  animate = true,
  keepMounted = false,
}: AnimeTabsContentProps) {
  const { value, baseId } = useTabsContext()
  const active = value === tabValue

  if (!animate) {
    if (!active && !keepMounted) return null

    return (
      <div
        role="tabpanel"
        id={`${baseId}-panel-${tabValue}`}
        aria-labelledby={`${baseId}-tab-${tabValue}`}
        tabIndex={0}
        style={active ? undefined : { display: 'none' }}
        className={cn('outline-none', className)}
      >
        {children}
      </div>
    )
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {active ? (
        <motion.div
          key={tabValue}
          role="tabpanel"
          id={`${baseId}-panel-${tabValue}`}
          aria-labelledby={`${baseId}-tab-${tabValue}`}
          tabIndex={0}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className={cn('outline-none', className)}
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
