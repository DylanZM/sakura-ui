import {
  AnimeDialogClose,
  AnimeDialogContent,
  AnimeDialogDescription,
  AnimeDialogOverlay,
  AnimeDialogPortal,
  AnimeDialogRoot,
  AnimeDialogTitle,
  AnimeDialogTrigger,
} from './AnimeDialog'

export const AnimeDialog = Object.assign(AnimeDialogRoot, {
  Trigger: AnimeDialogTrigger,
  Close: AnimeDialogClose,
  Portal: AnimeDialogPortal,
  Overlay: AnimeDialogOverlay,
  Content: AnimeDialogContent,
  Title: AnimeDialogTitle,
  Description: AnimeDialogDescription,
})

export {
  AnimeDialogClose,
  AnimeDialogContent,
  AnimeDialogDescription,
  AnimeDialogOverlay,
  AnimeDialogPortal,
  AnimeDialogRoot,
  AnimeDialogTitle,
  AnimeDialogTrigger,
}
export type {
  AnimeDialogContentProps,
  AnimeDialogProps,
  AnimeDialogSize,
} from './AnimeDialog'
