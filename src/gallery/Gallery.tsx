import { useEffect, useState, type ReactNode } from 'react'
import { AnimeButton } from '@/components/button'
import { AnimeCheckbox } from '@/components/checkbox'
import { AnimeInput } from '@/components/input'
import { AnimeTabs } from '@/components/tabs'
import { AnimeToggle } from '@/components/toggle'
import { useAnimeToast } from '@/components/toast'
import { cn } from '@/lib/cn'
import { useReducedMotionControl } from '@/lib/reduced-motion'
import { CodeBlock } from './CodeBlock'
import { GithubIcon } from './icons'
import { Section } from './Section'
import { components, installCode, navSections, sectionIds, type ComponentMeta } from './data'

type Theme = 'paper' | 'ink'
type Accent = 'sakura' | 'beni' | 'indigo' | 'lavender' | 'gold'

const accents: { name: Accent; label: string }[] = [
  { name: 'sakura', label: 'Sakura' },
  { name: 'beni', label: 'Beni' },
  { name: 'indigo', label: 'Indigo' },
  { name: 'lavender', label: 'Lavender' },
  { name: 'gold', label: 'Gold' },
]

const isAccent = (value: string | null): value is Accent =>
  accents.some((accent) => accent.name === value)

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? '')

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: [0, 0.2, 0.5, 1] },
    )

    for (const id of ids) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }

    return () => observer.disconnect()
  }, [ids])

  return active
}

function ThemeToggle({ theme, onChange }: { theme: Theme; onChange: (theme: Theme) => void }) {
  const options = [
    { value: 'paper' as const, label: 'Light theme', glyph: '日' },
    { value: 'ink' as const, label: 'Dark theme', glyph: '月' },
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
          onClick={() => onChange(option.value)}
          className={cn(
            'grid size-7 place-items-center rounded-md transition-colors',
            theme === option.value
              ? 'bg-accent text-accent-ink'
              : 'text-ink-soft hover:text-ink',
          )}
        >
          <span className="jp text-sm font-black leading-none">{option.glyph}</span>
        </button>
      ))}
    </div>
  )
}

function AccentPicker({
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

function HeroPanel() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div aria-hidden="true" className="absolute -inset-4 -rotate-2 rounded-2xl border-2 border-line bg-lavender/40" />

      <div className="panel relative rotate-1 overflow-hidden">
        <div className="flex items-center justify-between border-b-2 border-line bg-accent px-4 py-2 text-accent-ink">
          <span className="jp text-xs font-bold tracking-[0.28em]">ミッション</span>
          <span className="text-[11px] font-bold tracking-wider">LEVEL 42</span>
        </div>

        <div className="halftone p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="manga-title text-3xl">To adventure!</p>
              <p className="mt-1 text-xs text-ink-soft">The village needs you, friend.</p>
            </div>
            <span className="jp grid size-12 shrink-0 place-items-center rounded-xl border-2 border-line bg-gold text-2xl shadow-manga-sm">
              桜
            </span>
          </div>

          <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border-2 border-line bg-panel p-3">
            <AnimeToggle size="sm" label="Alerts" defaultChecked />
            <AnimeButton size="sm">Accept</AnimeButton>
          </div>

          <div className="mt-3 h-2 overflow-hidden rounded-full border-2 border-line bg-paper-2">
            <div className="h-full w-2/3 bg-accent" />
          </div>
          <p className="mt-1 text-right text-[10px] font-bold tracking-wide text-ink-soft">
            67% complete
          </p>
        </div>
      </div>

      <div className="panel jp absolute -left-4 -top-8 -rotate-6 bg-beni px-3 py-1 text-xs font-bold tracking-[0.2em] text-white">
        任務中
      </div>
      <div className="panel jp absolute -bottom-4 -right-4 rotate-3 bg-lavender px-3 py-1 text-xs font-bold tracking-[0.2em]">
        新着
      </div>
    </div>
  )
}

function ComponentSection({ meta, children }: { meta: ComponentMeta; children: ReactNode }) {
  return (
    <Section
      id={meta.id}
      index={meta.index}
      title={meta.name}
      jp={meta.jp}
      tag={meta.tag}
      description={meta.description}
      code={meta.code}
    >
      {children}
    </Section>
  )
}

export function Gallery() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'paper'
    const saved = window.localStorage.getItem('sakura-theme')
    if (saved === 'ink' || saved === 'paper') return saved
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'ink' : 'paper'
  })
  const [accent, setAccent] = useState<Accent>(() => {
    if (typeof window === 'undefined') return 'sakura'
    const saved = window.localStorage.getItem('sakura-accent')
    return isAccent(saved) ? saved : 'sakura'
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [notifications, setNotifications] = useState(true)
  const [remember, setRemember] = useState(true)
  const [terms, setTerms] = useState(false)
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState<string>()
  const [tab, setTab] = useState('home')
  const { reduced, setOverride } = useReducedMotionControl()
  const { toast } = useAnimeToast()
  const active = useActiveSection(sectionIds)

  const [buttonMeta, toggleMeta, checkboxMeta, inputMeta, tabsMeta, toastMeta] = components

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'ink') root.dataset.theme = 'ink'
    else delete root.dataset.theme
    window.localStorage.setItem('sakura-theme', theme)
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'ink' ? '#121118' : '#f7f2e8')
  }, [theme])

  useEffect(() => {
    document.documentElement.dataset.accent = accent
    window.localStorage.setItem('sakura-accent', accent)
  }, [accent])

  const save = () => {
    setLoading(true)
    setSuccess(false)
    window.setTimeout(() => {
      setLoading(false)
      setSuccess(true)
      window.setTimeout(() => setSuccess(false), 1800)
    }, 1000)
  }

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const linkClass = (id: string) =>
    cn(
      'flex items-center gap-2 rounded-lg border-2 px-3 py-1.5 text-sm font-semibold transition-colors',
      active === id
        ? 'border-line bg-accent text-accent-ink shadow-manga-sm'
        : 'border-transparent text-ink-soft hover:border-line hover:bg-panel hover:text-ink',
    )

  return (
    <div id="top">
      <header className="sticky top-0 z-50 border-b-2 border-line bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-3">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="jp grid size-9 place-items-center rounded-lg border-2 border-line bg-accent text-lg font-black text-accent-ink shadow-manga-sm">
              桜
            </span>
            <span className="leading-none">
              <span className="manga-title block text-lg">Sakura UI</span>
              <span className="jp block text-[9px] tracking-[0.3em] text-ink-soft">
                サクラ・ユーアイ
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 lg:flex">
            <button
              type="button"
              onClick={() => scrollTo('components')}
              className="text-sm font-semibold text-ink-soft transition-colors hover:text-accent"
            >
              Components
            </button>
            <button
              type="button"
              onClick={() => scrollTo('get-started')}
              className="text-sm font-semibold text-ink-soft transition-colors hover:text-accent"
            >
              Setup
            </button>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-2">
              <AnimeToggle
                size="sm"
                aria-label="Enable animations"
                checked={!reduced}
                onCheckedChange={(on) => setOverride(!on)}
              />
              <span className="hidden text-xs font-semibold text-ink-soft xl:block">Motion</span>
            </div>
            <AccentPicker accent={accent} onChange={setAccent} className="hidden sm:flex" />
            <ThemeToggle theme={theme} onChange={setTheme} />
            <a
              href="https://github.com/DylanZM/sakura-ui"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub repository"
              className="grid size-9 place-items-center rounded-xl border-2 border-line bg-panel text-ink shadow-manga-sm transition-colors hover:bg-accent hover:text-accent-ink"
            >
              <GithubIcon className="size-4" />
            </a>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden border-b-2 border-line">
        <div aria-hidden="true" className="speedlines absolute inset-0 opacity-60" />
        <div aria-hidden="true" className="halftone absolute inset-0 opacity-20" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-line bg-panel px-3 py-1 text-xs font-bold shadow-manga-sm">
              <span className="size-2 rounded-full bg-accent" />
              v0.1 · Anime components
            </span>

            <h1 className="manga-title mt-6 text-6xl sm:text-7xl lg:text-8xl">
              Sakura{' '}
              <span className="relative inline-block">
                <span className="text-outline">UI</span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-3 w-full -rotate-1 bg-accent/70"
                />
              </span>
            </h1>
            <p className="jp mt-4 text-sm tracking-[0.3em] text-ink-soft">サクラ・ユーアイ</p>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              Components with a manga soul: springs, onomatopoeia and ink. Built for interfaces
              that refuse to blend in.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <AnimeButton size="lg" onClick={() => scrollTo('components')}>
                Browse components
              </AnimeButton>
              <AnimeButton
                size="lg"
                variant="secondary"
                icon={<GithubIcon className="size-5" />}
                onClick={() =>
                  window.open('https://github.com/DylanZM/sakura-ui', '_blank', 'noopener,noreferrer')
                }
              >
                GitHub
              </AnimeButton>
            </div>

            <div className="mt-5 flex items-center gap-2 sm:hidden">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink-soft">
                Accent
              </span>
              <AccentPicker accent={accent} onChange={setAccent} />
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-ink-soft">
              <li>● Spring physics</li>
              <li>● Canvas VFX</li>
              <li>● Accessible</li>
              <li>● Ink theme</li>
            </ul>
          </div>

          <HeroPanel />
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 lg:grid lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-10">
        <aside className="hidden lg:block">
          <div className="sticky top-24 py-12">
            <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.24em] text-ink-soft">
              Components
            </p>
            <ul className="flex flex-col gap-1">
              <li>
                <a href="#components" className={linkClass('components')}>
                  Overview
                </a>
              </li>
              {components.map((component) => (
                <li key={component.id}>
                  <a href={`#${component.id}`} className={linkClass(component.id)}>
                    <span className="text-[10px] font-bold opacity-60">{component.index}</span>
                    {component.name}
                  </a>
                </li>
              ))}
            </ul>

            <p className="mb-2 mt-7 px-3 text-[10px] font-bold uppercase tracking-[0.24em] text-ink-soft">
              Guides
            </p>
            <ul className="flex flex-col gap-1">
              <li>
                <a href="#get-started" className={linkClass('get-started')}>
                  Setup
                </a>
              </li>
            </ul>

            <div className="mt-8 rounded-xl border-2 border-line bg-panel p-3 shadow-manga-sm">
              <p className="manga-title text-lg">v0.1.0</p>
              <p className="mt-1 text-[11px] leading-snug text-ink-soft">
                Springs · Ink · Katakana
              </p>
              <a
                href="https://github.com/DylanZM/sakura-ui"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-accent hover:underline"
              >
                <GithubIcon className="size-3.5" />
                View on GitHub ↗
              </a>
            </div>
          </div>
        </aside>

        <main className="min-w-0">
          <div className="lg:hidden">
            <div className="sticky top-[62px] z-40 -mx-5 border-b-2 border-line bg-paper/95 px-5 py-2 backdrop-blur">
              <div className="no-scrollbar flex gap-2 overflow-x-auto">
                {navSections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className={cn(
                      'shrink-0 rounded-full border-2 px-3 py-1 text-xs font-bold transition-colors',
                      active === section.id
                        ? 'border-line bg-accent text-accent-ink'
                        : 'border-line bg-panel text-ink-soft',
                    )}
                  >
                    {section.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-14 py-10 lg:py-12">
            <section id="components" className="scroll-mt-28">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-line pb-3">
                <div>
                  <h2 className="manga-title text-3xl">Components</h2>
                  <p className="jp text-[11px] tracking-[0.24em] text-ink-soft">コンポーネント</p>
                </div>
                <p className="max-w-sm text-sm leading-snug text-ink-soft">
                  Six primitives, each with its own motion signature. Jump to any chapter below.
                </p>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {components.map((component) => (
                  <a
                    key={component.id}
                    href={`#${component.id}`}
                    className="panel group flex items-start gap-3 p-4 transition-transform hover:-translate-y-0.5"
                  >
                    <span className="manga-title text-outline text-3xl leading-none">
                      {component.index}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold">{component.name}</span>
                        <span className="jp rounded-full border-2 border-line bg-paper-2 px-2 py-0.5 text-[9px] font-bold tracking-wider">
                          {component.jp}
                        </span>
                      </span>
                      <span className="mt-1 block text-xs leading-snug text-ink-soft">
                        {component.description}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </section>

            <ComponentSection meta={buttonMeta}>
              <div className="flex flex-col gap-6">
                <div className="flex flex-wrap items-center gap-3">
                  <AnimeButton>Confirm</AnimeButton>
                  <AnimeButton variant="secondary">Cancel</AnimeButton>
                  <AnimeButton variant="ghost">Skip</AnimeButton>
                  <AnimeButton variant="danger">Delete</AnimeButton>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <AnimeButton size="sm">Small</AnimeButton>
                  <AnimeButton size="md">Medium</AnimeButton>
                  <AnimeButton size="lg">Large</AnimeButton>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <AnimeButton onClick={save} loading={loading} success={success}>
                    {loading ? 'Saving' : success ? 'Saved' : 'Save'}
                  </AnimeButton>
                  <AnimeButton disabled>Disabled</AnimeButton>
                </div>
              </div>
            </ComponentSection>

            <ComponentSection meta={toggleMeta}>
              <div className="flex flex-col gap-5">
                <AnimeToggle
                  label="Notifications"
                  description="Alerts when something explodes"
                  checked={notifications}
                  onCheckedChange={setNotifications}
                />
                <AnimeToggle label="Stealth mode" defaultChecked />
                <div className="flex flex-wrap items-center gap-6">
                  <AnimeToggle size="sm" label="Compact" />
                  <AnimeToggle label="Disabled" disabled />
                </div>
              </div>
            </ComponentSection>

            <ComponentSection meta={checkboxMeta}>
              <div className="flex flex-col gap-5">
                <AnimeCheckbox
                  label="Remember me"
                  checked={remember}
                  onCheckedChange={setRemember}
                />
                <AnimeCheckbox
                  label="I accept the terms"
                  description="And the explosions that come with them"
                  checked={terms}
                  onCheckedChange={setTerms}
                />
                <div className="flex flex-wrap items-center gap-6">
                  <AnimeCheckbox indeterminate label="Partial selection" />
                  <AnimeCheckbox size="sm" label="Compact" defaultChecked />
                  <AnimeCheckbox label="Disabled" disabled />
                </div>
              </div>
            </ComponentSection>

            <ComponentSection meta={inputMeta}>
              <div className="flex flex-col gap-5">
                <AnimeInput label="Name" placeholder="Type something..." hint="Fearless." />
                <AnimeInput
                  label="Email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  error={emailError}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    setEmailError(undefined)
                  }}
                  onBlur={() => {
                    if (!email.includes('@')) setEmailError('Missing the @, friend')
                  }}
                />
                <AnimeInput label="Password" type="password" size="sm" placeholder="••••••" />
              </div>
            </ComponentSection>

            <ComponentSection meta={tabsMeta}>
              <AnimeTabs value={tab} onValueChange={setTab}>
                <AnimeTabs.List label="Sections">
                  <AnimeTabs.Trigger value="home">Home</AnimeTabs.Trigger>
                  <AnimeTabs.Trigger value="profile">Profile</AnimeTabs.Trigger>
                  <AnimeTabs.Trigger value="settings" disabled>
                    Settings
                  </AnimeTabs.Trigger>
                </AnimeTabs.List>

                <AnimeTabs.Content value="home">
                  <div className="panel p-4 text-sm">
                    Welcome to the village. Everything is ready for the mission.
                  </div>
                </AnimeTabs.Content>
                <AnimeTabs.Content value="profile">
                  <div className="panel p-4 text-sm">
                    Your character: level 42, chakra at max.
                  </div>
                </AnimeTabs.Content>
              </AnimeTabs>
            </ComponentSection>

            <ComponentSection meta={toastMeta}>
              <div className="flex flex-wrap items-center gap-3">
                <AnimeButton
                  variant="secondary"
                  onClick={() =>
                    toast({
                      title: 'Mission complete!',
                      description: 'You earned 120 XP and a rare sword.',
                      tone: 'accent',
                    })
                  }
                >
                  Success
                </AnimeButton>
                <AnimeButton
                  variant="danger"
                  onClick={() =>
                    toast({
                      title: 'Not enough chakra',
                      description: 'Wait a few seconds before trying again.',
                      tone: 'beni',
                    })
                  }
                >
                  Error
                </AnimeButton>
                <AnimeButton
                  variant="ghost"
                  onClick={() =>
                    toast({
                      title: 'New rank',
                      description: "You've been promoted to Jonin of the Leaf.",
                      tone: 'gold',
                      icon: '★',
                    })
                  }
                >
                  Rank
                </AnimeButton>
                <AnimeButton
                  variant="ghost"
                  onClick={() =>
                    toast({
                      title: "Hokage's message",
                      description: "The village trusts you. Don't mess it up.",
                      tone: 'lavender',
                    })
                  }
                >
                  Message
                </AnimeButton>
              </div>
            </ComponentSection>

            <section id="get-started" className="scroll-mt-28 border-t-2 border-line pt-10">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-ink-soft">
                    Guide
                  </p>
                  <h2 className="manga-title mt-1 text-3xl">Setup</h2>
                  <p className="jp text-[11px] tracking-[0.24em] text-ink-soft">はじめよう</p>
                </div>
                <p className="max-w-xs text-sm leading-snug text-ink-soft">
                  Three providers and the whole app gets ink, springs and katakana.
                </p>
              </div>

              <div className="mt-6 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
                <div className="panel relative overflow-hidden p-6 sm:p-8">
                  <div aria-hidden="true" className="halftone pointer-events-none absolute inset-0 opacity-35" />
                  <ol className="relative flex flex-col gap-5">
                    {[
                      [
                        '01',
                        'Wrap your app',
                        'ReducedMotionProvider respects the system preference.',
                      ],
                      [
                        '02',
                        'Mount the canvas',
                        'FxProvider adds a canvas layer for particles.',
                      ],
                      [
                        '03',
                        'Fire toasts',
                        'AnimeToastProvider enables useAnimeToast anywhere.',
                      ],
                    ].map(([number, title, text]) => (
                      <li key={number} className="flex gap-4">
                        <span className="manga-title text-outline text-3xl leading-none">
                          {number}
                        </span>
                        <span>
                          <span className="block text-sm font-bold">{title}</span>
                          <span className="mt-0.5 block text-xs leading-snug text-ink-soft">
                            {text}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ol>
                  <p className="relative mt-6 border-t-2 border-line pt-4 text-xs leading-snug text-ink-soft">
                    Every component accepts <code className="font-bold text-ink">className</code> and
                    forwards refs. Motion turns itself off with{' '}
                    <code className="font-bold text-ink">prefers-reduced-motion</code>.
                  </p>
                </div>
                <CodeBlock code={installCode} label="root.tsx" />
              </div>
            </section>

          </div>
        </main>
      </div>

      <footer className="border-t-2 border-line">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-8">
          <div className="flex items-center gap-2.5">
            <span className="jp grid size-8 place-items-center rounded-lg border-2 border-line bg-accent text-base font-black text-accent-ink">
              桜
            </span>
            <span className="text-sm font-semibold">
              Sakura UI · <span className="jp text-ink-soft">桜の下で</span>
            </span>
          </div>
          <p className="jp text-xs text-ink-soft">アニメ・漫画スタイル</p>
          <button
            type="button"
            onClick={() =>
              window.open('https://github.com/DylanZM/sakura-ui', '_blank', 'noopener,noreferrer')
            }
            className="inline-flex items-center gap-1.5 text-xs font-bold text-ink-soft transition-colors hover:text-accent"
          >
            <GithubIcon className="size-4" />
            GitHub ↗
          </button>
        </div>
      </footer>
    </div>
  )
}
