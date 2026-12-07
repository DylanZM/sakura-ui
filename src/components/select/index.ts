import {
  AnimeSelectContent,
  AnimeSelectGroup,
  AnimeSelectItem,
  AnimeSelectLabel,
  AnimeSelectRoot,
  AnimeSelectSeparator,
  AnimeSelectTrigger,
} from './AnimeSelect'
import * as Select from '@radix-ui/react-select'

export const AnimeSelect = Object.assign(AnimeSelectRoot, {
  Trigger: AnimeSelectTrigger,
  Content: AnimeSelectContent,
  Item: AnimeSelectItem,
  Group: AnimeSelectGroup,
  Label: AnimeSelectLabel,
  Separator: AnimeSelectSeparator,
  Value: Select.Value,
  Icon: Select.Icon,
})

export {
  AnimeSelectContent,
  AnimeSelectGroup,
  AnimeSelectItem,
  AnimeSelectLabel,
  AnimeSelectRoot,
  AnimeSelectSeparator,
  AnimeSelectTrigger,
}
export type {
  AnimeSelectContentProps,
  AnimeSelectProps,
  AnimeSelectTriggerProps,
} from './AnimeSelect'
