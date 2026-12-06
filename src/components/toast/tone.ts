import type { AnimeToastTone } from './context'

interface ToneStyle {
  seal: string
  progress: string
  glyph: string
  sfx: string
}

export const toastTones: Record<AnimeToastTone, ToneStyle> = {
  accent: {
    seal: 'bg-accent text-accent-ink',
    progress: 'bg-accent',
    glyph: 'ポ',
    sfx: 'ポン',
  },
  sakura: {
    seal: 'bg-sakura text-white',
    progress: 'bg-sakura',
    glyph: 'ポ',
    sfx: 'ポン',
  },
  beni: {
    seal: 'bg-beni text-white',
    progress: 'bg-beni',
    glyph: '！',
    sfx: 'ドン',
  },
  gold: {
    seal: 'bg-gold text-ink',
    progress: 'bg-gold',
    glyph: '★',
    sfx: 'キラッ',
  },
  lavender: {
    seal: 'bg-lavender text-ink',
    progress: 'bg-lavender',
    glyph: 'ピ',
    sfx: 'ピコッ',
  },
  ink: {
    seal: 'bg-indigo text-white',
    progress: 'bg-indigo',
    glyph: '…',
    sfx: 'ゴゴゴ',
  },
}
