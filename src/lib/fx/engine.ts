import { readPalette, type FxPalette } from './palette'
import type { FxSpawn } from './types'

type ParticleType =
  | 'puff'
  | 'wedge'
  | 'chip'
  | 'ring'
  | 'streak'
  | 'dust'
  | 'sfx'
  | 'cube'
  | 'donut'
  | 'line'
  | 'seam'
  | 'ribbon'
  | 'plume'
  | 'nova'
  | 'zslash'
  | 'flash'
  | 'bolt'
  | 'spark'
  | 'fan'

interface Particle {
  type: ParticleType
  x: number
  y: number
  vx: number
  vy: number
  ay: number
  drag: number
  life: number
  maxLife: number
  size: number
  rot: number
  vr: number
  color: string
  ink: string
  paper: string
  text?: string
  seed?: number
  extra?: number
}

const TAU = Math.PI * 2
const MAX_PARTICLES = 560
const JP_FONT = '"Noto Sans CJK JP", "Noto Sans JP", "Hiragino Sans", "Yu Gothic", sans-serif'

const rand = (min: number, max: number) => min + Math.random() * (max - min)
const easeOutBack = (t: number) => {
  const c1 = 1.70158
  const c3 = c1 + 1
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2)
}

export class FXEngine {
  private canvas: HTMLCanvasElement | null = null
  private ctx: CanvasRenderingContext2D | null = null
  private particles: Particle[] = []
  private raf = 0
  private last = 0
  private dpr = 1
  private reduced = false
  private running = false
  private resizeObserver: ResizeObserver | null = null

  mount(canvas: HTMLCanvasElement) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')
    if (!this.ctx) return

    this.resize()
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.resize())
      this.resizeObserver.observe(document.documentElement)
    } else {
      window.addEventListener('resize', this.resize)
    }
    document.addEventListener('visibilitychange', this.onVisibility)
  }

  unmount() {
    this.stop()
    this.resizeObserver?.disconnect()
    this.resizeObserver = null
    window.removeEventListener('resize', this.resize)
    document.removeEventListener('visibilitychange', this.onVisibility)
    this.particles = []
    this.ctx = null
    this.canvas = null
  }

  setReducedMotion(reduced: boolean) {
    this.reduced = reduced
    if (reduced) this.clear()
  }

  clear() {
    this.particles = []
    this.stop()
    if (this.ctx && this.canvas) {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)
    }
  }

  spawnFrom(el: Element | null, options: Omit<FxSpawn, 'x' | 'y'>) {
    if (!el) return
    const rect = el.getBoundingClientRect()
    this.spawn({
      ...options,
      width: options.width ?? rect.width,
      height: options.height ?? rect.height,
      x: rect.left + rect.width / 2 + (options.offsetX ?? 0),
      y: rect.top + rect.height / 2 + (options.offsetY ?? 0),
    })
  }

  spawn(options: FxSpawn) {
    if (this.reduced || !this.ctx) return
    const palette = readPalette()
    const { x, y, kind } = options

    switch (kind) {
      case 'burst':
        this.burst(x, y, palette, options)
        break
      case 'puff':
        this.puff(x, y, palette, options)
        break
      case 'splash':
        this.splash(x, y, palette, options)
        break
      case 'slash':
        this.slash(x, y, palette, options)
        break
      case 'ring':
        this.ring(x, y, palette, options)
        break
      case 'chips':
        this.chips(x, y, palette, options)
        break
      case 'dust':
        this.dust(x, y, palette, options)
        break
      case 'sfx':
        this.sfx(x, y, palette, options)
        break
      case 'cubes':
        this.cubes(x, y, palette, options)
        break
      case 'donut':
        this.donut(x, y, palette, options)
        break
      case 'lines':
        this.lines(x, y, palette, options)
        break
      case 'seam':
        this.seam(x, y, palette, options)
        break
      case 'ribbons':
        this.ribbons(x, y, palette, options)
        break
      case 'smoke':
        this.smoke(x, y, palette, options)
        break
      case 'nova':
        this.nova(x, y, palette, options)
        break
      case 'zslash':
        this.zslash(x, y, palette, options)
        break
      case 'flash':
        this.flash(x, y, palette, options)
        break
      case 'bolt':
        this.bolt(x, y, palette, options)
        break
      case 'spark':
        this.spark(x, y, palette, options)
        break
      case 'wedge':
        this.wedge(x, y, palette, options)
        break
    }

    this.start()
  }

  private push(particle: Particle) {
    if (this.particles.length >= MAX_PARTICLES) this.particles.shift()
    this.particles.push(particle)
  }

  private base(palette: FxPalette): Pick<Particle, 'ink' | 'paper'> {
    return { ink: palette.ink, paper: palette.paper }
  }

  private colorOf(options: FxSpawn, palette: FxPalette, fallback: string) {
    if (options.color) return options.color
    if (options.tone) return palette[options.tone]
    return fallback
  }

  private burst(x: number, y: number, palette: FxPalette, options: FxSpawn) {
    const count = options.count ?? 14
    const power = options.power ?? 1
    const color = this.colorOf(options, palette, palette.accent)
    const base = this.base(palette)

    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * TAU + rand(-0.14, 0.14)
      const speed = rand(260, 560) * power
      const life = rand(0.32, 0.56)
      this.push({
        type: 'wedge',
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        ay: 420,
        drag: 0.9,
        life,
        maxLife: life,
        size: rand(6, 13),
        rot: angle,
        vr: rand(-9, 9),
        color: i % 4 === 0 ? palette.gold : color,
        ...base,
      })
    }

    const puffs = Math.max(4, Math.round(count / 2))
    for (let i = 0; i < puffs; i += 1) {
      const angle = rand(0, TAU)
      const speed = rand(60, 220) * power
      const life = rand(0.45, 0.9)
      this.push({
        type: 'puff',
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 24,
        ay: -50,
        drag: 0.9,
        life,
        maxLife: life,
        size: rand(8, 20),
        rot: 0,
        vr: rand(-2, 2),
        color: palette.lavender,
        ...base,
      })
    }

    this.ring(x, y, palette, { kind: 'ring', x, y, power })
  }

  private puff(x: number, y: number, palette: FxPalette, options: FxSpawn) {
    const count = options.count ?? 10
    const base = this.base(palette)
    for (let i = 0; i < count; i += 1) {
      const angle = rand(0, TAU)
      const speed = rand(40, 190)
      const life = rand(0.5, 1)
      this.push({
        type: 'puff',
        x: x + rand(-6, 6),
        y: y + rand(-6, 6),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 30,
        ay: -70,
        drag: 0.92,
        life,
        maxLife: life,
        size: rand(9, 24),
        rot: 0,
        vr: rand(-1.5, 1.5),
        color: this.colorOf(options, palette, palette.lavender),
        ...base,
      })
    }
  }

  private splash(x: number, y: number, palette: FxPalette, options: FxSpawn) {
    const count = options.count ?? 12
    const baseAngle = options.angle ?? -Math.PI / 2
    const color = this.colorOf(options, palette, palette.accent)
    const base = this.base(palette)
    for (let i = 0; i < count; i += 1) {
      const angle = baseAngle + rand(-0.7, 0.7)
      const speed = rand(120, 400) * (options.power ?? 1)
      const life = rand(0.3, 0.65)
      this.push({
        type: 'dust',
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        ay: 640,
        drag: 0.98,
        life,
        maxLife: life,
        size: rand(2.5, 6),
        rot: 0,
        vr: 0,
        color,
        ...base,
      })
    }
  }

  private slash(x: number, y: number, palette: FxPalette, options: FxSpawn) {
    const angle = options.angle ?? rand(-0.6, 0.6)
    const life = 0.3
    this.push({
      type: 'streak',
      x,
      y,
      vx: Math.cos(angle) * 180,
      vy: Math.sin(angle) * 180,
      ay: 0,
      drag: 0.94,
      life,
      maxLife: life,
      size: 120 * (options.power ?? 1),
      rot: angle,
      vr: 0,
      color: this.colorOf(options, palette, palette.accent),
      ...this.base(palette),
    })
  }

  private ring(x: number, y: number, palette: FxPalette, options: FxSpawn) {
    const life = 0.45
    this.push({
      type: 'ring',
      x,
      y,
      vx: 0,
      vy: 0,
      ay: 0,
      drag: 1,
      life,
      maxLife: life,
      size: 8,
      rot: 0,
      vr: 0,
      color: this.colorOf(options, palette, palette.ink),
      ...this.base(palette),
    })
  }

  private chips(x: number, y: number, palette: FxPalette, options: FxSpawn) {
    const count = options.count ?? 8
    const power = options.power ?? 1
    const colors = [palette.accent, palette.lavender, palette.gold]
    for (let i = 0; i < count; i += 1) {
      const angle = rand(0, TAU)
      const speed = rand(160, 440) * power
      const life = rand(0.35, 0.7)
      this.push({
        type: 'chip',
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 80,
        ay: 520,
        drag: 0.97,
        life,
        maxLife: life,
        size: rand(4, 9),
        rot: rand(0, TAU),
        vr: rand(-10, 10),
        color: this.colorOf(options, palette, colors[i % colors.length]),
        ...this.base(palette),
      })
    }
  }

  private dust(x: number, y: number, palette: FxPalette, options: FxSpawn) {
    const count = options.count ?? 8
    const base = this.base(palette)
    for (let i = 0; i < count; i += 1) {
      const life = rand(0.3, 0.65)
      this.push({
        type: 'dust',
        x: x + rand(-10, 10),
        y: y + rand(-4, 4),
        vx: rand(-70, 70),
        vy: rand(-110, -20),
        ay: 300,
        drag: 0.96,
        life,
        maxLife: life,
        size: rand(2, 5),
        rot: 0,
        vr: 0,
        color: this.colorOf(options, palette, palette.ink),
        ...base,
      })
    }
  }

  private sfx(x: number, y: number, palette: FxPalette, options: FxSpawn) {
    const life = 0.85
    this.push({
      type: 'sfx',
      x,
      y,
      vx: 0,
      vy: -22,
      ay: -8,
      drag: 0.98,
      life,
      maxLife: life,
      size: 34 * (options.scale ?? 1),
      rot: rand(-0.14, 0.08),
      vr: 0,
      color: this.colorOf(options, palette, palette.accent),
      text: options.text ?? 'ドン',
      ...this.base(palette),
    })
  }

  private cubes(x: number, y: number, palette: FxPalette, options: FxSpawn) {
    const count = options.count ?? 6
    const power = options.power ?? 1
    const baseAngle = options.angle ?? -Math.PI / 2
    const base = this.base(palette)
    const colors = [palette.accent, palette.sakura, palette.lavender, palette.gold]
    for (let i = 0; i < count; i += 1) {
      const angle = baseAngle + rand(-0.85, 0.85)
      const speed = rand(130, 320) * power
      const life = rand(0.55, 0.95)
      this.push({
        type: 'cube',
        x: x + rand(-12, 12),
        y: y + rand(-6, 6),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 120,
        ay: 720,
        drag: 0.985,
        life,
        maxLife: life,
        size: rand(8, 15) * (options.scale ?? 1),
        rot: rand(0, TAU),
        vr: rand(-5, 5),
        color: this.colorOf(options, palette, colors[i % colors.length]),
        seed: rand(0, TAU),
        ...base,
      })
    }
  }

  private donut(x: number, y: number, palette: FxPalette, options: FxSpawn) {
    const life = 0.62
    this.push({
      type: 'donut',
      x,
      y,
      vx: 0,
      vy: -26,
      ay: -40,
      drag: 0.95,
      life,
      maxLife: life,
      size: rand(17, 23) * (options.scale ?? 1),
      rot: rand(-0.35, 0.35),
      vr: rand(-1.2, 1.2),
      color: this.colorOf(options, palette, palette.lavender),
      ...this.base(palette),
    })
  }

  private lines(x: number, y: number, palette: FxPalette, options: FxSpawn) {
    const count = options.count ?? 14
    const scale = (options.scale ?? 1) * (options.power ?? 1)
    const baseAngle = options.angle
    const base = this.base(palette)
    for (let i = 0; i < count; i += 1) {
      const angle =
        baseAngle !== undefined
          ? baseAngle + rand(-0.32, 0.32)
          : (i / count) * TAU + rand(-0.1, 0.1)
      const life = rand(0.24, 0.44)
      this.push({
        type: 'line',
        x,
        y,
        vx: 0,
        vy: 0,
        ay: 0,
        drag: 1,
        life,
        maxLife: life,
        size: rand(34, 82) * scale,
        rot: angle,
        vr: 0,
        color: i % 4 === 0 ? palette.accent : this.colorOf(options, palette, palette.ink),
        seed: rand(0, TAU),
        extra: rand(8, 26) * scale,
        ...base,
      })
    }
  }


  private seam(x: number, y: number, palette: FxPalette, options: FxSpawn) {
    const life = 0.28
    this.push({
      type: 'seam',
      x,
      y,
      vx: 0,
      vy: 0,
      ay: 0,
      drag: 1,
      life,
      maxLife: life,
      size: (options.width ?? 200) * (options.scale ?? 1),
      rot: 0,
      vr: 0,
      color: this.colorOf(options, palette, palette.accent),
      ...this.base(palette),
    })
  }

  private ribbons(x: number, y: number, palette: FxPalette, options: FxSpawn) {
    const half = (options.width ?? 220) / 2
    const life = 0.42
    const base = this.base(palette)
    for (const side of [-1, 1]) {
      this.push({
        type: 'ribbon',
        x: x + side * Math.max(0, half - 4),
        y,
        vx: side * 60,
        vy: -18,
        ay: 0,
        drag: 0.92,
        life,
        maxLife: life,
        size: 78 * (options.scale ?? 1),
        rot: side > 0 ? 0 : Math.PI,
        vr: side * 0.8,
        color: this.colorOf(options, palette, palette.lavender),
        seed: side,
        ...base,
      })
    }
  }

  private smoke(x: number, y: number, palette: FxPalette, options: FxSpawn) {
    const half = (options.width ?? 220) / 2
    const base = this.base(palette)
    for (const side of [-1, 1]) {
      const life = rand(0.46, 0.62)
      this.push({
        type: 'plume',
        x: x + side * half * 0.72,
        y: y - 6,
        vx: side * 16,
        vy: -44,
        ay: -34,
        drag: 0.95,
        life,
        maxLife: life,
        size: 24 * (options.scale ?? 1),
        rot: 0,
        vr: 0,
        color: palette.paper,
        seed: side,
        ...base,
      })
    }
  }

  private nova(x: number, y: number, palette: FxPalette, options: FxSpawn) {
    const life = 0.34
    this.push({
      type: 'nova',
      x,
      y,
      vx: 0,
      vy: 0,
      ay: 0,
      drag: 1,
      life,
      maxLife: life,
      size: 78 * (options.scale ?? 1),
      rot: 0,
      vr: 0,
      color: this.colorOf(options, palette, palette.accent),
      ...this.base(palette),
    })
  }

  private zslash(x: number, y: number, palette: FxPalette, options: FxSpawn) {
    const life = 0.3
    this.push({
      type: 'zslash',
      x,
      y,
      vx: 0,
      vy: 0,
      ay: 0,
      drag: 1,
      life,
      maxLife: life,
      size: (options.width ?? 180) * (options.scale ?? 1),
      rot: 0,
      vr: 0,
      color: this.colorOf(options, palette, palette.accent),
      ...this.base(palette),
    })
  }

  private flash(x: number, y: number, palette: FxPalette, options: FxSpawn) {
    const life = 0.32
    this.push({
      type: 'flash',
      x,
      y,
      vx: 0,
      vy: 0,
      ay: 0,
      drag: 1,
      life,
      maxLife: life,
      size: 106 * (options.scale ?? 1),
      rot: rand(-0.2, 0.2),
      vr: rand(-1, 1),
      color: this.colorOf(options, palette, palette.accent),
      ...this.base(palette),
    })
  }

  private bolt(x: number, y: number, palette: FxPalette, options: FxSpawn) {
    const life = 0.26
    this.push({
      type: 'bolt',
      x,
      y,
      vx: 0,
      vy: 0,
      ay: 0,
      drag: 1,
      life,
      maxLife: life,
      size: 118 * (options.power ?? 1) * (options.scale ?? 1),
      rot: options.angle ?? 0,
      vr: 0,
      color: this.colorOf(options, palette, palette.accent),
      ...this.base(palette),
    })
  }

  private wedge(x: number, y: number, palette: FxPalette, options: FxSpawn) {
    const count = options.count ?? 3
    const base = options.angle ?? 0
    const spread = options.power ?? 1.35
    const life = 0.28
    const baseColor = this.colorOf(options, palette, palette.accent)
    for (let i = 0; i < count; i += 1) {
      const t = count === 1 ? 0.5 : i / (count - 1)
      this.push({
        type: 'fan',
        x,
        y,
        vx: 0,
        vy: 0,
        ay: 0,
        drag: 1,
        life,
        maxLife: life,
        size: 11 * (options.scale ?? 1) * (0.82 + (i % 2 ? 0.22 : 0)),
        rot: base + (t - 0.5) * spread,
        vr: 0,
        color: baseColor,
        seed: i,
        ...this.base(palette),
      })
    }
  }

  private spark(x: number, y: number, palette: FxPalette, options: FxSpawn) {
    const life = 0.8
    this.push({
      type: 'spark',
      x,
      y,
      vx: 0,
      vy: 0,
      ay: 0,
      drag: 1,
      life,
      maxLife: life,
      size: 15 * (options.scale ?? 1),
      rot: rand(-0.3, 0.3),
      vr: rand(-1, 1),
      color: this.colorOf(options, palette, palette.accent),
      ...this.base(palette),
    })
  }

  private draw(particle: Particle) {
    const ctx = this.ctx
    if (!ctx) return

    const progress = 1 - particle.life / particle.maxLife
    const alpha = Math.min(1, particle.life / (particle.maxLife * 0.45))

    ctx.save()
    ctx.globalAlpha = Math.max(0, alpha)
    ctx.translate(particle.x, particle.y)
    ctx.rotate(particle.rot)
    ctx.lineJoin = 'round'

    switch (particle.type) {
      case 'puff': {
        const radius = particle.size * (0.8 + progress * 0.7)
        ctx.fillStyle = particle.paper
        ctx.strokeStyle = particle.ink
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.arc(0, 0, radius, 0, TAU)
        ctx.fill()
        ctx.stroke()
        ctx.globalAlpha *= 0.45
        ctx.fillStyle = particle.color
        ctx.beginPath()
        ctx.arc(-radius * 0.28, -radius * 0.28, radius * 0.36, 0, TAU)
        ctx.fill()
        break
      }
      case 'wedge': {
        const size = particle.size * (1 - progress * 0.35)
        ctx.fillStyle = particle.color
        ctx.strokeStyle = particle.ink
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(size, 0)
        ctx.lineTo(-size * 0.6, size * 0.58)
        ctx.lineTo(-size * 0.6, -size * 0.58)
        ctx.closePath()
        ctx.fill()
        ctx.stroke()
        break
      }
      case 'chip': {
        const size = particle.size
        ctx.fillStyle = particle.color
        ctx.strokeStyle = particle.ink
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.moveTo(0, -size)
        ctx.lineTo(size * 0.7, 0)
        ctx.lineTo(0, size)
        ctx.lineTo(-size * 0.7, 0)
        ctx.closePath()
        ctx.fill()
        ctx.stroke()
        break
      }
      case 'ring': {
        const radius = particle.size + progress * 74
        ctx.strokeStyle = particle.color
        ctx.lineWidth = Math.max(0.5, 3 * (1 - progress))
        ctx.beginPath()
        ctx.arc(0, 0, radius, 0, TAU)
        ctx.stroke()
        break
      }
      case 'streak': {
        const half = particle.size / 2
        ctx.lineCap = 'round'
        ctx.strokeStyle = particle.ink
        ctx.lineWidth = 10
        ctx.beginPath()
        ctx.moveTo(-half, 0)
        ctx.lineTo(half, 0)
        ctx.stroke()
        ctx.strokeStyle = particle.paper
        ctx.lineWidth = 6
        ctx.beginPath()
        ctx.moveTo(-half, 0)
        ctx.lineTo(half, 0)
        ctx.stroke()
        ctx.strokeStyle = particle.color
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(-half, 0)
        ctx.lineTo(half, 0)
        ctx.stroke()
        break
      }
      case 'dust': {
        ctx.fillStyle = particle.color
        ctx.beginPath()
        ctx.arc(0, 0, particle.size * (1 - progress * 0.5), 0, TAU)
        ctx.fill()
        break
      }
      case 'sfx': {
        const pop = easeOutBack(Math.min(1, progress * 3.4))
        ctx.scale(pop, pop)
        const text = particle.text ?? ''
        ctx.font = `900 ${particle.size}px ${JP_FONT}`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.strokeStyle = particle.ink
        ctx.lineWidth = Math.max(4, particle.size * 0.17)
        ctx.strokeText(text, 0, 0)
        ctx.fillStyle = particle.paper
        ctx.fillText(text, 0, 0)

        ctx.fillStyle = particle.color
        ctx.fillRect(
          -particle.size * 0.72,
          particle.size * 0.62,
          particle.size * 1.44,
          Math.max(2, particle.size * 0.09),
        )
        break
      }
      case 'cube': {
        ctx.rotate(-particle.rot)
        const s = particle.size * (0.7 + progress * 0.4)
        const ax = particle.rot * 0.8 + progress * 4
        const ay = (particle.seed ?? 0) + progress * 5
        const cosX = Math.cos(ax)
        const sinX = Math.sin(ax)
        const cosY = Math.cos(ay)
        const sinY = Math.sin(ay)
        const project = ([vx, vy, vz]: readonly number[]) => {
          const x1 = vx * cosY + vz * sinY
          const z1 = -vx * sinY + vz * cosY
          const y1 = vy * cosX - z1 * sinX
          const z2 = vy * sinX + z1 * cosX
          return [x1 * s, y1 * s, z2] as const
        }
        const verts: readonly (readonly [number, number, number])[] = [
          [-1, -1, -1],
          [1, -1, -1],
          [1, 1, -1],
          [-1, 1, -1],
          [-1, -1, 1],
          [1, -1, 1],
          [1, 1, 1],
          [-1, 1, 1],
        ]
        const faces = [
          [0, 1, 2, 3],
          [4, 7, 6, 5],
          [0, 4, 5, 1],
          [2, 6, 7, 3],
          [0, 3, 7, 4],
          [1, 5, 6, 2],
        ]
        const projected = verts.map(project)
        const sorted = faces
          .map((face) => {
            const pts = face.map((idx) => projected[idx])
            const depth = (pts[0][2] + pts[1][2] + pts[2][2] + pts[3][2]) / 4
            return { pts, depth }
          })
          .sort((a, b) => a.depth - b.depth)
        ctx.lineJoin = 'round'
        ctx.lineWidth = 1.6
        ctx.strokeStyle = particle.ink
        for (const { pts, depth } of sorted) {
          ctx.beginPath()
          ctx.moveTo(pts[0][0], pts[0][1])
          for (let i = 1; i < pts.length; i += 1) ctx.lineTo(pts[i][0], pts[i][1])
          ctx.closePath()
          ctx.fillStyle = depth > 0.25 ? particle.color : depth > -0.5 ? particle.paper : particle.ink
          ctx.fill()
          ctx.stroke()
        }
        break
      }
      case 'donut': {
        const radius = particle.size * (0.55 + progress * 1.15)
        const inner = radius * (0.42 + progress * 0.16)
        ctx.beginPath()
        ctx.ellipse(0, 0, radius, radius * 0.58, 0, 0, TAU)
        ctx.ellipse(0, 0, inner, inner * 0.58, 0, 0, TAU, true)
        ctx.fillStyle = particle.paper
        ctx.fill('evenodd')
        ctx.strokeStyle = particle.ink
        ctx.lineWidth = Math.max(1, 2.4 * (1 - progress * 0.55))
        ctx.stroke()
        ctx.beginPath()
        ctx.ellipse(0, 0, inner, inner * 0.58, 0, 0, TAU)
        ctx.strokeStyle = particle.color
        ctx.lineWidth = 1.6
        ctx.stroke()
        break
      }
      case 'line': {
        const grow = easeOutBack(Math.min(1, progress * 2.6))
        const fade = 1 - Math.max(0, (progress - 0.55) / 0.45)
        const inner = particle.extra ?? 10
        const length = particle.size * grow * (0.65 + progress * 0.55)
        const width = 1.6 + length * 0.045
        ctx.globalAlpha *= Math.max(0, fade)
        ctx.fillStyle = particle.color
        ctx.beginPath()
        ctx.moveTo(inner, 0)
        ctx.lineTo(inner + length, -width)
        ctx.lineTo(inner + length, width)
        ctx.closePath()
        ctx.fill()
        break
      }
      case 'seam': {
        const w = particle.size
        const grow = easeOutBack(Math.min(1, progress * 3.8))
        const s = grow * (1 - Math.max(0, (progress - 0.66) / 0.34) * 0.88)
        ctx.save()
        ctx.translate(0, 4)
        // Hot-pink belly crescent hugging the underside of the trigger
        ctx.beginPath()
        ctx.moveTo(-w * 0.46 * s, -10 * s)
        ctx.quadraticCurveTo(0, 30 * s, w * 0.46 * s, -10 * s)
        ctx.quadraticCurveTo(0, 10 * s, -w * 0.46 * s, -10 * s)
        ctx.closePath()
        ctx.fillStyle = particle.color
        ctx.fill()
        ctx.strokeStyle = particle.ink
        ctx.lineWidth = 2.6 * s
        ctx.stroke()
        // Sweeping white + lavender katana slash crescent slicing across the seam
        const x0 = -w * 0.68 * s
        const y0 = 46 * s
        const x1 = w * 0.66 * s
        const y1 = -28 * s
        const blade = new Path2D()
        blade.moveTo(x0, y0)
        blade.quadraticCurveTo(w * 0.14 * s, 66 * s, x1, y1)
        blade.quadraticCurveTo(w * 0.04 * s, 36 * s, x0, y0)
        blade.closePath()
        ctx.save()
        ctx.translate(0, 4.5 * s)
        ctx.fillStyle = particle.color
        ctx.fill(blade)
        ctx.restore()
        ctx.fillStyle = particle.color
        ctx.globalAlpha *= 0.55
        ctx.fill(blade)
        ctx.globalAlpha /= 0.55
        ctx.save()
        ctx.clip(blade)
        ctx.translate(-4 * s, -6 * s)
        ctx.fillStyle = particle.paper
        ctx.fill(blade)
        ctx.restore()
        ctx.strokeStyle = particle.ink
        ctx.lineWidth = 2.8 * s
        ctx.lineJoin = 'round'
        ctx.stroke(blade)
        ctx.restore()
        break
      }
      case 'ribbon': {
        const grow = easeOutBack(Math.min(1, progress * 2.1))
        const fade = 1 - Math.max(0, (progress - 0.45) / 0.55)
        ctx.globalAlpha *= Math.max(0, fade)
        const reach = particle.size * grow * (0.7 + progress * 0.5)
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.bezierCurveTo(reach * 0.9, 10, reach * 0.25, 40, reach * 1.12, 30)
        ctx.quadraticCurveTo(reach * 1.38, 20, reach * 1.15, 11)
        ctx.quadraticCurveTo(reach * 0.92, 20, reach * 0.72, 24)
        ctx.bezierCurveTo(reach * 0.12, 28, reach * 0.6, 10, 0, 6.5)
        ctx.closePath()
        ctx.fillStyle = particle.paper
        ctx.fill()
        ctx.save()
        ctx.clip()
        ctx.fillStyle = particle.color
        ctx.globalAlpha *= 0.5
        ctx.fillRect(-10, 0, reach * 1.6, 42)
        ctx.restore()
        ctx.strokeStyle = particle.ink
        ctx.lineWidth = Math.max(1, 2.2 * fade)
        ctx.lineJoin = 'round'
        ctx.stroke()
        break
      }
      case 'plume': {
        const grow = easeOutBack(Math.min(1, progress * 2.8))
        const fade = 1 - Math.max(0, (progress - 0.5) / 0.5)
        const cell = particle.size * (0.72 + progress * 0.55) * grow
        ctx.globalAlpha *= Math.max(0, Math.min(1, fade * 1.4))
        ctx.lineWidth = 2.4
        for (let i = 0; i < 5; i += 1) {
          const f = i / 4
          const cx = (particle.seed ?? 0) * (0.24 + f * 0.32) * cell * (i % 2 ? 1 : -0.7)
          const cy = -f * cell * 2.9 - progress * cell * 1.1
          const rr = cell * (0.72 + f * 0.48)
          ctx.beginPath()
          ctx.arc(cx - 3, cy + 3, rr, 0, TAU)
          ctx.fillStyle = particle.color
          ctx.globalAlpha *= 0.55
          ctx.fill()
          ctx.globalAlpha /= 0.55
          ctx.beginPath()
          ctx.arc(cx, cy, rr, 0, TAU)
          ctx.fillStyle = particle.paper
          ctx.fill()
          ctx.strokeStyle = particle.ink
          ctx.stroke()
        }
        break
      }
      case 'nova': {
        const grow = easeOutBack(Math.min(1, progress * 3.4))
        const s = grow * (1 - Math.max(0, (progress - 0.52) / 0.48))
        const R = particle.size * (0.78 + progress * 0.42) * s
        if (R > 1) {
          const drawCross = (radV: number, radH: number, diag: number, waist: number, color: string, lw: number) => {
            const spikes: [number, number][] = [
              [0, -radV],
              [waist, -waist],
              [diag, -diag],
              [waist * 1.15, -waist * 0.45],
              [radH, 0],
              [waist * 1.15, waist * 0.45],
              [diag, diag],
              [waist, waist],
              [0, radV],
              [-waist, waist],
              [-diag, diag],
              [-waist * 1.15, waist * 0.45],
              [-radH, 0],
              [-waist * 1.15, -waist * 0.45],
              [-diag, -diag],
              [-waist, -waist],
            ]
            spikes.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)))
            ctx.closePath()
            if (lw > 0) {
              ctx.strokeStyle = particle.ink
              ctx.lineWidth = lw
              ctx.lineJoin = 'miter'
              ctx.stroke()
            }
            ctx.fillStyle = color
            ctx.fill()
          }
          ctx.beginPath()
          drawCross(R * 1.12, R * 0.9, R * 0.46, R * 0.16, particle.color, Math.max(1.2, 3 * s))
          ctx.beginPath()
          drawCross(R * 0.68, R * 0.54, R * 0.24, R * 0.09, particle.paper, 0)
          for (const [ox, oy, rr] of [
            [-36, -54, 9.5],
            [-98, 52, 10.5],
          ] as const) {
            const mr = rr * s
            if (mr < 1) continue
            ctx.beginPath()
            for (let i = 0; i < 10; i += 1) {
              const a = -Math.PI / 2 + (i / 10) * TAU
              const rad = i % 2 ? mr * 0.44 : mr
              const px = ox * s + Math.cos(a) * rad
              const py = oy * s + Math.sin(a) * rad
              if (i === 0) ctx.moveTo(px, py)
              else ctx.lineTo(px, py)
            }
            ctx.closePath()
            ctx.fillStyle = particle.color
            ctx.fill()
            ctx.strokeStyle = particle.ink
            ctx.lineWidth = Math.max(1, 2 * s)
            ctx.stroke()
          }
        }
        break
      }
      case 'zslash': {
        const s = easeOutBack(Math.min(1, progress * 4)) * (1 - Math.max(0, (progress - 0.55) / 0.45))
        if (s < 0.05) break
        const w = particle.size
        const h = w * 0.3
        const hw = w * 0.52
        const hh = h * 0.88
        const pts: [number, number][] = [
          [-hw * 1.1, -hh * 0.42],
          [hw * 1.06, -hh * 1.28],
          [-hw * 1.02, hh * 1.26],
          [hw * 1.14, hh * 0.36],
        ]
        const drawZ = (halfW: number, color: string, strokeW: number) => {
          const [p0, p1, p2, p3] = pts
          ctx.beginPath()
          ctx.moveTo(p0[0], p0[1])
          ctx.lineTo(p1[0] + halfW * 1.4, p1[1] - halfW * 0.9)
          ctx.lineTo(p2[0] + halfW * 1.6, p2[1] - halfW * 0.5)
          ctx.lineTo(p3[0], p3[1])
          ctx.lineTo(p2[0] - halfW * 1.4, p2[1] + halfW * 0.9)
          ctx.lineTo(p1[0] - halfW * 1.6, p1[1] + halfW * 0.5)
          ctx.closePath()
          if (strokeW > 0) {
            ctx.strokeStyle = particle.ink
            ctx.lineWidth = strokeW
            ctx.lineJoin = 'miter'
            ctx.stroke()
          }
          ctx.fillStyle = color
          ctx.fill()
        }
        drawZ(8.2 * s, particle.color, 2.8 * s)
        drawZ(3.4 * s, particle.paper, 0)
        break
      }
      case 'flash': {
        const grow = easeOutBack(Math.min(1, progress * 4.6))
        const s = grow * (1 - Math.max(0, (progress - 0.48) / 0.52))
        if (s < 0.05) break
        const R = particle.size * (0.62 + progress * 0.55) * s
        const spikes = 14
        for (let i = 0; i < spikes; i += 1) {
          const a0 = (i / spikes) * TAU
          const a1 = ((i + 0.5) / spikes) * TAU
          const a2 = ((i + 1) / spikes) * TAU
          const tip = R * (i % 2 ? 0.72 : 1.12)
          ctx.beginPath()
          ctx.moveTo(0, 0)
          ctx.lineTo(Math.cos(a1) * tip, Math.sin(a1) * tip)
          ctx.lineTo(Math.cos(a2) * R * 0.5, Math.sin(a2) * R * 0.5)
          ctx.lineTo(Math.cos(a0) * R * 0.5, Math.sin(a0) * R * 0.5)
          ctx.closePath()
          ctx.fillStyle = i % 2 ? particle.paper : particle.color
          ctx.fill()
          ctx.strokeStyle = particle.ink
          ctx.lineWidth = Math.max(1, 2.2 * s)
          ctx.lineJoin = 'miter'
          ctx.stroke()
        }
        break
      }
      case 'bolt': {
        const grow = easeOutBack(Math.min(1, progress * 4))
        const s = grow * (1 - Math.max(0, (progress - 0.52) / 0.48))
        if (s < 0.05) break
        const L = particle.size * (0.7 + progress * 0.3) * s
        const W = 12 * s
        const zig: [number, number, number][] = [
          [0, 0, 0.22],
          [0.34, -0.22, 0.95],
          [0.28, 0.14, 0.65],
          [0.64, -0.18, 0.8],
          [0.56, 0.16, 0.5],
          [1, 0, 0],
        ]
        const left: [number, number][] = []
        const right: [number, number][] = []
        for (const [u, off, wm] of zig) {
          const bx = u * L
          const by = off * L * 0.45
          const hw = (W * wm * 0.5) * s
          left.push([bx, by - hw])
          right.push([bx, by + hw])
        }
        ctx.beginPath()
        ctx.moveTo(left[0][0], left[0][1])
        for (let i = 1; i < left.length; i += 1) ctx.lineTo(left[i][0], left[i][1])
        for (let i = right.length - 1; i >= 0; i -= 1) ctx.lineTo(right[i][0], right[i][1])
        ctx.closePath()
        ctx.strokeStyle = particle.color
        ctx.lineWidth = Math.max(1.5, 5.4 * s)
        ctx.lineJoin = 'miter'
        ctx.stroke()
        ctx.fillStyle = particle.paper
        ctx.fill()
        ctx.strokeStyle = particle.ink
        ctx.lineWidth = Math.max(1, 1.8 * s)
        ctx.stroke()
        break
      }
      case 'fan': {
        const grow = easeOutBack(Math.min(1, progress * 3.6))
        const s = grow * (1 - Math.max(0, (progress - 0.5) / 0.5))
        if (s < 0.05) break
        const w = particle.size * s
        const r0 = 15 * s
        const len = 34 * s
        ctx.beginPath()
        ctx.moveTo(r0, 0)
        ctx.lineTo(r0 + len, -w)
        ctx.lineTo(r0 + len * 0.88, w)
        ctx.closePath()
        ctx.fillStyle = particle.color
        ctx.fill()
        ctx.strokeStyle = particle.ink
        ctx.lineWidth = Math.max(1, 1.8 * s)
        ctx.lineJoin = 'miter'
        ctx.stroke()
        break
      }
      case 'spark': {
        const grow = easeOutBack(Math.min(1, progress * 4))
        const fade = 1 - Math.max(0, (progress - 0.55) / 0.45)
        const s = grow * fade
        if (s < 0.05) break
        const R = particle.size * s
        ctx.beginPath()
        for (let i = 0; i < 8; i += 1) {
          const a = (i / 8) * TAU
          const rr = i % 2 ? R * 0.24 : R
          const px = Math.cos(a) * rr
          const py = Math.sin(a) * rr
          if (i === 0) ctx.moveTo(px, py)
          else ctx.lineTo(px, py)
        }
        ctx.closePath()
        ctx.fillStyle = particle.color
        ctx.fill()
        ctx.strokeStyle = particle.ink
        ctx.lineWidth = Math.max(1, 1.8 * s)
        ctx.stroke()
        break
      }
    }

    ctx.restore()
  }

  private start() {
    if (this.running || !this.ctx) return
    this.running = true
    this.last = performance.now()
    this.raf = requestAnimationFrame(this.tick)
  }

  private stop() {
    if (this.raf) cancelAnimationFrame(this.raf)
    this.raf = 0
    this.running = false
  }

  private tick = (now: number) => {
    if (!this.ctx || !this.canvas) return

    const dt = Math.min(0.05, (now - this.last) / 1000 || 0.016)
    this.last = now

    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)
    this.ctx.save()
    this.ctx.scale(this.dpr, this.dpr)

    const alive: Particle[] = []
    for (const particle of this.particles) {
      particle.life -= dt
      if (particle.life <= 0) continue

      const damping = Math.pow(particle.drag, dt * 60)
      particle.vx *= damping
      particle.vy = particle.vy * damping + particle.ay * dt
      particle.x += particle.vx * dt
      particle.y += particle.vy * dt
      particle.rot += particle.vr * dt

      this.draw(particle)
      alive.push(particle)
    }

    this.particles = alive
    this.ctx.restore()

    if (this.particles.length > 0) {
      this.raf = requestAnimationFrame(this.tick)
    } else {
      this.running = false
      this.raf = 0
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)
    }
  }

  private resize = () => {
    if (!this.canvas) return
    const width = window.innerWidth
    const height = window.innerHeight
    this.dpr = Math.min(2, window.devicePixelRatio || 1)
    this.canvas.width = Math.floor(width * this.dpr)
    this.canvas.height = Math.floor(height * this.dpr)
    this.canvas.style.width = `${width}px`
    this.canvas.style.height = `${height}px`
  }

  private onVisibility = () => {
    if (document.hidden) {
      this.stop()
    } else if (this.particles.length > 0) {
      this.start()
    }
  }
}
