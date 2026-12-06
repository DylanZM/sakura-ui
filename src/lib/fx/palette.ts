export interface FxPalette {
  ink: string
  paper: string
  accent: string
  sakura: string
  beni: string
  gold: string
  lavender: string
}

const FALLBACK: FxPalette = {
  ink: '#16151a',
  paper: '#fffdf8',
  accent: '#ff4d8d',
  sakura: '#ff4d8d',
  beni: '#e8262f',
  gold: '#f2c14e',
  lavender: '#c9c4f2',
}

export function readPalette(): FxPalette {
  if (typeof window === 'undefined' || typeof getComputedStyle !== 'function') {
    return FALLBACK
  }

  const styles = getComputedStyle(document.documentElement)
  const read = (name: string, fallback: string) => styles.getPropertyValue(name).trim() || fallback

  return {
    ink: read('--ink', FALLBACK.ink),
    paper: read('--panel', FALLBACK.paper),
    accent: read('--accent', FALLBACK.accent),
    sakura: read('--sakura', FALLBACK.sakura),
    beni: read('--beni', FALLBACK.beni),
    gold: read('--gold', FALLBACK.gold),
    lavender: read('--lavender', FALLBACK.lavender),
  }
}
