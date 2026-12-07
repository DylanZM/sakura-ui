import {
  AnimeSheetClose,
  AnimeSheetContent,
  AnimeSheetDescription,
  AnimeSheetOverlay,
  AnimeSheetPortal,
  AnimeSheetRoot,
  AnimeSheetTitle,
  AnimeSheetTrigger,
} from './AnimeSheet'

export const AnimeSheet = Object.assign(AnimeSheetRoot, {
  Trigger: AnimeSheetTrigger,
  Close: AnimeSheetClose,
  Portal: AnimeSheetPortal,
  Overlay: AnimeSheetOverlay,
  Content: AnimeSheetContent,
  Title: AnimeSheetTitle,
  Description: AnimeSheetDescription,
})

export {
  AnimeSheetClose,
  AnimeSheetContent,
  AnimeSheetDescription,
  AnimeSheetOverlay,
  AnimeSheetPortal,
  AnimeSheetRoot,
  AnimeSheetTitle,
  AnimeSheetTrigger,
}
export type {
  AnimeSheetContentProps,
  AnimeSheetProps,
  AnimeSheetSide,
} from './AnimeSheet'
