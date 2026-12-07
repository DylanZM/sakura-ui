import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/cn'
import { useFx, type FxTone } from '@/lib/fx'
import { useReducedMotion } from '@/lib/reduced-motion'
import { useSquash } from '@/lib/motion/useSquash'

export type AnimeButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type AnimeButtonSize = 'sm' | 'md' | 'lg'

type MotionButtonProps = ComponentPropsWithoutRef<typeof motion.button>

export interface AnimeButtonProps extends Omit<MotionButtonProps, 'ref' | 'children'> {
  variant?: AnimeButtonVariant
  size?: AnimeButtonSize
  loading?: boolean
  success?: boolean
  icon?: ReactNode
  children?: ReactNode
}

interface ButtonVariant {
  className: string
  fx?: {
    burst?: number
    burstTone?: FxTone
    puff?: number
    word?: string
    wordTone?: FxTone
  }
}

const variants: Record<AnimeButtonVariant, ButtonVariant> = {
  primary: {
    className: 'bg-accent text-accent-ink hover:brightness-105',
    fx: { burst: 16, burstTone: 'accent', word: 'ドン', wordTone: 'accent' },
  },
  secondary: {
    className: 'bg-panel text-ink hover:bg-paper-2',
    fx: { burst: 10, burstTone: 'lavender', word: 'カチッ', wordTone: 'accent' },
  },
  ghost: {
    className: 'border-transparent bg-transparent text-ink hover:bg-paper-2',
    fx: { puff: 6 },
  },
  danger: {
    className: 'bg-beni text-white hover:brightness-105',
    fx: { burst: 18, burstTone: 'beni', word: 'ドン', wordTone: 'beni' },
  },
}

const sizeClasses: Record<AnimeButtonSize, string> = {
  sm: 'h-9 gap-1.5 px-4 text-sm',
  md: 'h-11 gap-2 px-6 text-sm',
  lg: 'h-13 gap-2.5 px-8 text-base',
}

function Spinner() {
  return (
    <span
      aria-hidden="true"
      className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
    />
  )
}

function CheckIcon() {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 520, damping: 18 }}
    >
      <motion.path
        d="M4 12.5l5 5L20 6.5"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
      />
    </motion.svg>
  )
}

export const AnimeButton = forwardRef<HTMLButtonElement, AnimeButtonProps>(function AnimeButton(
  {
    variant = 'primary',
    size = 'md',
    loading = false,
    success = false,
    icon,
    disabled,
    className,
    children,
    onClick,
    onPointerDown,
    onPointerUp,
    onPointerLeave,
    onPointerCancel,
    onKeyDown,
    onKeyUp,
    onBlur,
    style,
    type = 'button',
    ...props
  },
  ref,
) {
  const localRef = useRef<HTMLButtonElement>(null)
  const [pressed, setPressed] = useState(false)
  const [impact, setImpact] = useState(false)
  const { scaleX, scaleY, y, press, release } = useSquash()
  const fx = useFx()
  const reduced = useReducedMotion()

  useImperativeHandle(ref, () => localRef.current as HTMLButtonElement, [])

  const isDisabled = Boolean(disabled) || loading

  const startPress = () => {
    setPressed(true)
    press()
  }

  const endPress = () => {
    setPressed(false)
    release()
  }

  const celebrate = () => {
    const el = localRef.current
    const config = variants[variant].fx
    if (!el || !config) return

    if (config.burst) {
      fx.spawnFrom(el, {
        kind: 'burst',
        count: config.burst,
        tone: config.burstTone,
        power: variant === 'danger' ? 1.15 : 1,
      })
    }

    if (config.puff) {
      fx.spawnFrom(el, { kind: 'puff', count: config.puff })
    }

    if (config.word) {
      const sfx = {
        sm: { offsetX: 34, offsetY: -58, scale: 0.74 },
        md: { offsetX: 46, offsetY: -74, scale: 0.92 },
        lg: { offsetX: 56, offsetY: -88, scale: 1.08 },
      }[size]
      fx.spawnFrom(el, {
        kind: 'sfx',
        text: config.word,
        tone: config.wordTone,
        ...sfx,
      })
    }
  }

  return (
    <motion.button
      {...props}
      ref={localRef}
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      data-variant={variant}
      data-state={success ? 'success' : loading ? 'loading' : undefined}
      style={{ ...style, scaleX, scaleY, y, filter: impact ? 'invert(1)' : undefined }}
      className={cn(
        'relative inline-flex select-none items-center justify-center rounded-xl border-2 border-line font-semibold tracking-tight transition-[background-color,filter,box-shadow] duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent',
        sizeClasses[size],
        variants[variant].className,
        variant !== 'ghost' && (pressed ? 'shadow-manga-sm' : 'shadow-manga'),
        disabled && 'cursor-not-allowed opacity-50',
        loading && 'cursor-wait',
        className,
      )}
      onPointerDown={(event) => {
        onPointerDown?.(event)
        if (event.button !== 0 || isDisabled) return
        startPress()
      }}
      onPointerUp={(event) => {
        onPointerUp?.(event)
        endPress()
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event)
        endPress()
      }}
      onPointerCancel={(event) => {
        onPointerCancel?.(event)
        endPress()
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (isDisabled) return
        if (event.key === ' ' || event.key === 'Enter') startPress()
      }}
      onKeyUp={(event) => {
        onKeyUp?.(event)
        if (event.key === ' ' || event.key === 'Enter') endPress()
      }}
      onBlur={(event) => {
        onBlur?.(event)
        endPress()
      }}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented || isDisabled) return
        if (!reduced) {
          setImpact(true)
          window.setTimeout(() => setImpact(false), 48)
        }
        celebrate()
      }}
    >
      {loading ? <Spinner /> : success ? <CheckIcon /> : icon}
      {children ? <span>{children}</span> : null}
    </motion.button>
  )
})
