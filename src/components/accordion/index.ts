import { AnimeAccordionRoot } from './AnimeAccordion'
import { AnimeAccordionItem } from './AnimeAccordion'
import { AnimeAccordionTrigger } from './AnimeAccordion'
import { AnimeAccordionContent } from './AnimeAccordion'

export const AnimeAccordion = Object.assign(AnimeAccordionRoot, {
  Item: AnimeAccordionItem,
  Trigger: AnimeAccordionTrigger,
  Content: AnimeAccordionContent,
})

export type { AnimeAccordionProps } from './AnimeAccordion'
export type { AnimeAccordionItemProps } from './AnimeAccordion'
export type { AnimeAccordionTriggerProps } from './AnimeAccordion'
export type { AnimeAccordionContentProps } from './AnimeAccordion'