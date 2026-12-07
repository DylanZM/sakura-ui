import * as RadioGroup from '@radix-ui/react-radio-group'
import { AnimeRadioGroupItem, AnimeRadioGroupRoot } from './AnimeRadioGroup'

export const AnimeRadioGroup = Object.assign(AnimeRadioGroupRoot, {
  Item: AnimeRadioGroupItem,
  Indicator: RadioGroup.Indicator,
})

export { AnimeRadioGroupItem, AnimeRadioGroupRoot }
export type { AnimeRadioGroupProps } from './AnimeRadioGroup'
