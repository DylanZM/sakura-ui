import { AnimatePresence, motion } from 'motion/react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { useTabsContext } from './context'

export interface AnimeTabsContentProps {
  value: string
  children: ReactNode
  className?: string
}

export function AnimeTabsContent({ value: tabValue, children, className }: AnimeTabsContentProps) {
  const { value, baseId } = useTabsContext()
  const active = value === tabValue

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
