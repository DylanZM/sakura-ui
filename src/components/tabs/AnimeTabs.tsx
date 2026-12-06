import { useId, useState, type ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { TabsContext } from './context'

export interface AnimeTabsProps {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  children: ReactNode
  className?: string
  effects?: boolean
}

export function AnimeTabs({
  value,
  defaultValue = '',
  onValueChange,
  children,
  className,
  effects = true,
}: AnimeTabsProps) {
  const [internal, setInternal] = useState(defaultValue)
  const isControlled = value !== undefined
  const current = isControlled ? value : internal
  const baseId = useId()

  const setValue = (next: string) => {
    if (!isControlled) setInternal(next)
    onValueChange?.(next)
  }

  return (
    <TabsContext.Provider value={{ value: current, setValue, baseId, effects }}>
      <div className={cn('flex flex-col gap-4', className)}>{children}</div>
    </TabsContext.Provider>
  )
}
