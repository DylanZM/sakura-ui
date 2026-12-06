export type Theme = 'paper' | 'ink'
export type Accent = 'sakura' | 'beni' | 'indigo' | 'lavender' | 'gold'

export const accents: Accent[] = ['sakura', 'beni', 'indigo', 'lavender', 'gold']

export const isAccent = (value: unknown): value is Accent =>
  typeof value === 'string' && accents.includes(value as Accent)
