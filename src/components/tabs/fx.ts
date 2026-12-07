import type { FxApi } from '../../lib/fx'

export function spawnTabFx(fx: FxApi, el: Element | null) {
  if (!el) return
  fx.spawnFrom(el, { kind: 'burst', count: 6, tone: 'lavender', power: 0.7 })
  fx.spawnFrom(el, { kind: 'puff', count: 4 })
  fx.spawnFrom(el, {
    kind: 'sfx',
    text: 'ポン',
    tone: 'accent',
    offsetX: 18,
    offsetY: -78,
    scale: 0.54,
  })
}
