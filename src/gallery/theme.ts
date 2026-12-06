export type Theme = 'paper' | 'ink'
export type Accent = 'sakura' | 'beni' | 'indigo' | 'lavender' | 'gold'

export const accents: { name: Accent; label: string }[] = [
  { name: 'sakura', label: 'Sakura' },
  { name: 'beni', label: 'Beni' },
  { name: 'indigo', label: 'Indigo' },
  { name: 'lavender', label: 'Lavender' },
  { name: 'gold', label: 'Gold' },
]

export const isAccent = (value: string | null): value is Accent =>
  accents.some((accent) => accent.name === value)
