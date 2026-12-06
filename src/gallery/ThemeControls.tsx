import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { FiCheck, FiChevronDown, FiMoon, FiSun } from 'react-icons/fi'
import { motion, AnimatePresence } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/cn'
import { useReducedMotion } from '@/lib/reduced-motion'
import { accents, type Accent, type Theme } from './theme'

// ---------------------------------------------------------------------------
// Katana slash overlay data
// ---------------------------------------------------------------------------

const SLASH_DELAY = 0.05
const THEME_SWITCH_DELAY = 150
const TOTAL_DURATION = 420

type Particle = {
  cx: number
  cy: number
  r: number
  dx: number
  dy: number
  delay: number
}

const PARTICLES: Particle[] = [
  { cx: 36, cy: 18, r: 1.2, dx: -18, dy: -10, delay: 0.12 },
  { cx: 36, cy: 18, r: 0.9, dx: 20, dy: -8, delay: 0.13 },
  { cx: 36, cy: 18, r: 1.1, dx: -14, dy: 12, delay: 0.14 },
  { cx: 36, cy: 18, r: 0.8, dx: 16, dy: 10, delay: 0.15 },
  { cx: 36, cy: 18, r: 1.0, dx: -6, dy: -16, delay: 0.125 },
  { cx: 36, cy: 18, r: 0.7, dx: 8, dy: 15, delay: 0.145 },
]

type Petal = {
  d: string
  fromX: number
  fromY: number
  toX: number
  toY: number
  rotate: number
  delay: number
}

const PETALS: Petal[] = [
  {
    d: 'M0 -3 C2 -1 3 2 0 4 C-3 2 -2 -1 0 -3 Z',
    fromX: 36,
    fromY: 18,
    toX: 14,
    toY: 6,
    rotate: -40,
    delay: 0.13,
  },
  {
    d: 'M0 -3 C2 -1 3 2 0 4 C-3 2 -2 -1 0 -3 Z',
    fromX: 36,
    fromY: 18,
    toX: 58,
    toY: 8,
    rotate: 35,
    delay: 0.14,
  },
  {
    d: 'M0 -3 C2 -1 3 2 0 4 C-3 2 -2 -1 0 -3 Z',
    fromX: 36,
    fromY: 18,
    toX: 12,
    toY: 28,
    rotate: -15,
    delay: 0.15,
  },
  {
    d: 'M0 -3 C2 -1 3 2 0 4 C-3 2 -2 -1 0 -3 Z',
    fromX: 36,
    fromY: 18,
    toX: 60,
    toY: 26,
    rotate: 50,
    delay: 0.16,
  },
  {
    d: 'M0 -3 C2 -1 3 2 0 4 C-3 2 -2 -1 0 -3 Z',
    fromX: 36,
    fromY: 18,
    toX: 30,
    toY: 4,
    rotate: 10,
    delay: 0.135,
  },
  {
    d: 'M0 -3 C2 -1 3 2 0 4 C-3 2 -2 -1 0 -3 Z',
    fromX: 36,
    fromY: 18,
    toX: 44,
    toY: 32,
    rotate: -25,
    delay: 0.155,
  },
]

const SPEED_LINES = [
  { x1: 66, y1: 4, x2: 50, y2: 12, delay: 0.06 },
  { x1: 22, y1: 6, x2: 6, y2: 14, delay: 0.07 },
  { x1: 64, y1: 30, x2: 48, y2: 22, delay: 0.065 },
  { x1: 24, y1: 30, x2: 8, y2: 22, delay: 0.075 },
]

function KatanaSlashOverlay() {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 72 36"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15, delay: 0.25 }}
    >
      <defs>
        <filter id="katana-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="katana-slash" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="25%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#ff365d" />
          <stop offset="100%" stopColor="#ff365d" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Speed lines */}
      {SPEED_LINES.map((line, index) => (
        <motion.line
          key={`speed-${index}`}
          x1={line.x1}
          y1={line.y1}
          x2={line.x2}
          y2={line.y2}
          stroke="#ff365d"
          strokeWidth={0.8}
          strokeLinecap="round"
          opacity={0}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.7, 0] }}
          transition={{ duration: 0.12, delay: line.delay, ease: 'easeOut' }}
        />
      ))}

      {/* Slash (crescent, inspired by sakuga-vfx checkbox) */}
      <motion.path
        d="M 70 2 Q 36 18 2 34"
        fill="none"
        stroke="url(#katana-slash)"
        strokeWidth={6}
        strokeLinecap="round"
        filter="url(#katana-glow)"
        initial={{ pathLength: 0, opacity: 1 }}
        animate={{ pathLength: 1, opacity: [1, 1, 0] }}
        transition={{
          pathLength: { duration: 0.2, delay: SLASH_DELAY, ease: [0.2, 0.8, 0.2, 1] },
          opacity: { duration: 0.28, delay: SLASH_DELAY, times: [0, 0.65, 1], ease: 'easeOut' },
        }}
      />
      <motion.path
        d="M 70 2 Q 36 18 2 34"
        fill="none"
        stroke="#ffffff"
        strokeWidth={2.2}
        strokeLinecap="round"
        opacity={0.9}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: [0, 0.9, 0] }}
        transition={{
          pathLength: { duration: 0.2, delay: SLASH_DELAY, ease: [0.2, 0.8, 0.2, 1] },
          opacity: { duration: 0.28, delay: SLASH_DELAY, times: [0, 0.4, 1], ease: 'easeOut' },
        }}
      />

      {/* Impact wave */}
      <motion.circle
        cx={36}
        cy={18}
        r={0}
        fill="none"
        stroke="#ff365d"
        strokeWidth={1.2}
        opacity={0.8}
        filter="url(#katana-glow)"
        initial={{ r: 0, opacity: 0.8 }}
        animate={{ r: [0, 16, 22], opacity: [0.8, 0.4, 0] }}
        transition={{ duration: 0.25, delay: 0.12, ease: 'easeOut' }}
      />

      {/* Flash */}
      <motion.circle
        cx={36}
        cy={18}
        r={0}
        fill="#ffffff"
        opacity={0}
        filter="url(#katana-glow)"
        initial={{ r: 0, opacity: 0 }}
        animate={{ r: [0, 12, 0], opacity: [0, 0.55, 0] }}
        transition={{ duration: 0.2, delay: 0.12, ease: 'easeOut' }}
      />

      {/* Particles */}
      {PARTICLES.map((particle, index) => (
        <motion.circle
          key={`particle-${index}`}
          cx={particle.cx}
          cy={particle.cy}
          r={particle.r}
          fill="#ff365d"
          initial={{ x: 0, y: 0, opacity: 0 }}
          animate={{ x: particle.dx, y: particle.dy, opacity: [0, 1, 0] }}
          transition={{ duration: 0.28, delay: particle.delay, ease: 'easeOut' }}
        />
      ))}

      {/* Sakura petals */}
      {PETALS.map((petal, index) => (
        <motion.path
          key={`petal-${index}`}
          d={petal.d}
          fill="#ff365d"
          opacity={0.9}
          initial={{ x: petal.fromX, y: petal.fromY, rotate: 0, opacity: 0 }}
          animate={{
            x: petal.toX,
            y: petal.toY,
            rotate: petal.rotate,
            opacity: [0, 1, 0],
          }}
          transition={{ duration: 0.32, delay: petal.delay, ease: 'easeOut' }}
        />
      ))}
    </motion.svg>
  )
}

export function ThemeToggle({
  theme,
  onChange,
}: {
  theme: Theme
  onChange: (theme: Theme) => void
}) {
  const reduced = useReducedMotion()
  const isInk = theme === 'ink'
  const [slashing, setSlashing] = useState(false)
  const slashTimer = useRef<number | null>(null)
  const endTimer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (slashTimer.current) window.clearTimeout(slashTimer.current)
      if (endTimer.current) window.clearTimeout(endTimer.current)
    }
  }, [])

  const handleClick = () => {
    const next: Theme = isInk ? 'paper' : 'ink'
    if (reduced) {
      onChange(next)
      return
    }
    if (slashing) return
    setSlashing(true)
    slashTimer.current = window.setTimeout(() => {
      onChange(next)
    }, THEME_SWITCH_DELAY)
    endTimer.current = window.setTimeout(() => {
      setSlashing(false)
    }, TOTAL_DURATION)
  }

  return (
    <motion.button
      type="button"
      role="switch"
      aria-label="Tema oscuro"
      aria-checked={isInk}
      title={isInk ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
      onClick={handleClick}
      whileTap={reduced ? undefined : { scale: 0.94 }}
      className="relative grid h-9 w-[72px] grid-cols-2 overflow-hidden rounded-xl border-2 border-line bg-panel shadow-manga-sm"
    >
      <span aria-hidden="true" className="absolute inset-0">
        <motion.span
          className="absolute inset-0 bg-accent"
          style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
          initial={false}
          animate={{ opacity: isInk ? 0 : 1 }}
          transition={{ duration: reduced ? 0 : 0.22 }}
        />
        <motion.span
          className="absolute inset-0 bg-accent"
          style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
          initial={false}
          animate={{ opacity: isInk ? 1 : 0 }}
          transition={{ duration: reduced ? 0 : 0.22 }}
        />
      </span>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[150%] w-[2px] -translate-x-1/2 -translate-y-1/2 rotate-[20deg] bg-line"
      />

      <motion.span
        className={cn(
          'relative z-10 grid place-items-center',
          isInk ? 'text-ink-soft' : 'text-accent-ink',
        )}
        initial={false}
        animate={
          reduced
            ? undefined
            : {
                rotate: isInk ? -90 : 0,
                scale: isInk ? 0.7 : 1,
                opacity: isInk ? 0.45 : 1,
              }
        }
        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      >
        <FiSun className="size-4" />
      </motion.span>

      <motion.span
        className={cn(
          'relative z-10 grid place-items-center',
          isInk ? 'text-accent-ink' : 'text-ink-soft',
        )}
        initial={false}
        animate={
          reduced
            ? undefined
            : {
                rotate: isInk ? 0 : 90,
                scale: isInk ? 1 : 0.7,
                opacity: isInk ? 1 : 0.45,
              }
        }
        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      >
        <FiMoon className="size-4" />
      </motion.span>

      <AnimatePresence>
        {slashing ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20"
          >
            <KatanaSlashOverlay />
          </span>
        ) : null}
      </AnimatePresence>
    </motion.button>
  )
}


export function AccentDropdown({
  accent,
  onChange,
  className,
}: {
  accent: Accent
  onChange: (accent: Accent) => void
  className?: string
}) {
  const reduced = useReducedMotion()
  const current = accents.find((option) => option.name === accent) ?? accents[0]

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          aria-label={`Accent: ${current.label}`}
          title="Change accent"
          className={cn(
            'flex h-9 items-center gap-2 rounded-xl border-2 border-line bg-panel px-2.5 text-xs font-bold text-ink shadow-manga-sm outline-none transition-colors hover:bg-accent-soft',
            className,
          )}
        >
          <span
            aria-hidden="true"
            className="size-4 rounded-full border border-line/50"
            style={{ background: `var(--accent-${current.name})` }}
          />
          {/* <span className="hidden md:inline">{current.label}</span> */}
          <FiChevronDown className="size-3.5 text-ink-soft" />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content asChild sideOffset={8} align="end" collisionPadding={8}>
          <motion.div
            initial={reduced ? false : { opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: reduced ? 0 : 0.16, ease: 'easeOut' }}
            style={{ transformOrigin: 'var(--radix-dropdown-menu-content-transform-origin)' }}
            className="z-[60] min-w-48 rounded-xl border-2 border-line bg-panel p-1.5 shadow-manga"
          >
          
            <DropdownMenu.RadioGroup
              aria-label="Accent color"
              value={accent}
              onValueChange={(value) => onChange(value as Accent)}
            >
              {accents.map((option) => (
                <DropdownMenu.RadioItem
                  key={option.name}
                  value={option.name}
                  className="flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-2 py-2 text-xs font-semibold outline-none transition-colors data-[highlighted]:bg-accent data-[highlighted]:text-accent-ink"
                >
                  <span
                    aria-hidden="true"
                    className="size-4 rounded-full border border-line/50"
                    style={{ background: `var(--accent-${option.name})` }}
                  />
                  <span>{option.label}</span>
                  <DropdownMenu.ItemIndicator className="ml-auto">
                    <FiCheck className="size-3.5" />
                  </DropdownMenu.ItemIndicator>
                </DropdownMenu.RadioItem>
              ))}
            </DropdownMenu.RadioGroup>
          </motion.div>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}

export function AccentPicker({
  accent,
  onChange,
  className,
}: {
  accent: Accent
  onChange: (accent: Accent) => void
  className?: string
}) {
  return (
    <div
      role="group"
      aria-label="Accent color"
      className={cn(
        'flex items-center gap-2 rounded-xl border-2 border-line bg-panel p-1 shadow-manga-sm',
        className,
      )}
    >
      {accents.map((option) => (
        <button
          key={option.name}
          type="button"
          title={option.label}
          aria-label={`${option.label} accent`}
          aria-pressed={accent === option.name}
          onClick={() => onChange(option.name)}
          className="grid size-7 place-items-center rounded-full transition-transform hover:scale-105"
        >
          <span
            aria-hidden="true"
            className={cn(
              'size-4 rounded-full border border-line/50 transition-shadow',
              accent === option.name && 'ring-2 ring-line ring-offset-2 ring-offset-panel',
            )}
            style={{ background: `var(--accent-${option.name})` }}
          />
        </button>
      ))}
    </div>
  )
}