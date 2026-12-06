import { createContext, useContext } from 'react'

export interface TabsContextValue {
  value: string
  setValue: (value: string) => void
  baseId: string
  effects: boolean
}

export const TabsContext = createContext<TabsContextValue | null>(null)

export function useTabsContext() {
  const context = useContext(TabsContext)
  if (!context) {
    throw new Error('AnimeTabs components must be used inside <AnimeTabs>')
  }
  return context
}
