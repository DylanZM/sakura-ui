import { AnimeTabs as AnimeTabsRoot } from './AnimeTabs'
import { AnimeTabsContent } from './AnimeTabsContent'
import { AnimeTabsList } from './AnimeTabsList'
import { AnimeTabsTrigger } from './AnimeTabsTrigger'

export const AnimeTabs = Object.assign(AnimeTabsRoot, {
  List: AnimeTabsList,
  Trigger: AnimeTabsTrigger,
  Content: AnimeTabsContent,
})

export type { AnimeTabsProps } from './AnimeTabs'
export type { AnimeTabsContentProps } from './AnimeTabsContent'
export type { AnimeTabsListProps } from './AnimeTabsList'
export type { AnimeTabsTriggerProps } from './AnimeTabsTrigger'
