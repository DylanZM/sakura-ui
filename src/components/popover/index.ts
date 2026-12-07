import {
  AnimePopoverAnchor,
  AnimePopoverArrow,
  AnimePopoverClose,
  AnimePopoverContent,
  AnimePopoverPortal,
  AnimePopoverRoot,
  AnimePopoverTrigger,
} from './AnimePopover'

export const AnimePopover = Object.assign(AnimePopoverRoot, {
  Trigger: AnimePopoverTrigger,
  Close: AnimePopoverClose,
  Anchor: AnimePopoverAnchor,
  Portal: AnimePopoverPortal,
  Content: AnimePopoverContent,
  Arrow: AnimePopoverArrow,
})

export {
  AnimePopoverAnchor,
  AnimePopoverArrow,
  AnimePopoverClose,
  AnimePopoverContent,
  AnimePopoverPortal,
  AnimePopoverRoot,
  AnimePopoverTrigger,
}
export type {
  AnimePopoverContentProps,
  AnimePopoverProps,
} from './AnimePopover'
