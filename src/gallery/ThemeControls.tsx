import { cn } from '@/lib/cn'
import { accents, type Accent, type Theme } from './theme'

export function ThemeToggle({
  theme,
  onChange,
}: {
  theme: Theme
  onChange: (theme: Theme) => void
}) {
  const sun = (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <circle cx="12" cy="12" r="4" fill="currentColor" stroke="none" />
      <path
        strokeLinecap="round"
        d="M12 2v2.2M12 19.8V22M2 12h2.2M19.8 12H22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M19.1 4.9l-1.6 1.6M6.5 17.5l-1.6 1.6"
      />
    </svg>
  )
  const moon = (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"
      />
    </svg>
  )

  const options = [
    { value: 'paper' as const, label: 'Tema claro', icon: sun },
    { value: 'ink' as const, label: 'Tema oscuro', icon: moon },
  ]

  return (
    <div
      role="group"
      aria-label="Color theme"
      className="flex items-center gap-1 rounded-xl border-2 border-line bg-panel p-1 shadow-manga-sm"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-label={option.label}
          aria-pressed={theme === option.value}
          title={option.label}
          onClick={() => onChange(option.value)}
          className={cn(
            'grid size-7 place-items-center rounded-md transition-colors',
            theme === option.value
              ? 'bg-accent text-accent-ink'
              : 'text-ink-soft hover:text-ink',
          )}
        >
          <span className="grid size-4 place-items-center [&_svg]:size-4">{option.icon}</span>
        </button>
      ))}
    </div>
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
        'flex items-center gap-1 rounded-xl border-2 border-line bg-panel p-1 shadow-manga-sm',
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
