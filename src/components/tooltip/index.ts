import {
  AnimeTooltipArrow,
  AnimeTooltipContent,
  AnimeTooltipPortal,
  AnimeTooltipProvider,
  AnimeTooltipRoot,
  AnimeTooltipTrigger,
} from './AnimeTooltip'

export const AnimeTooltip = Object.assign(AnimeTooltipRoot, {
  Provider: AnimeTooltipProvider,
  Trigger: AnimeTooltipTrigger,
  Portal: AnimeTooltipPortal,
  Content: AnimeTooltipContent,
  Arrow: AnimeTooltipArrow,
})

export {
  AnimeTooltipArrow,
  AnimeTooltipContent,
  AnimeTooltipPortal,
  AnimeTooltipProvider,
  AnimeTooltipRoot,
  AnimeTooltipTrigger,
}
export type {
  AnimeTooltipContentProps,
  AnimeTooltipProps,
} from './AnimeTooltip'
