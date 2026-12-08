import { useEffect, useState, type ReactNode } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { AnimeAccordion } from '@/components/accordion'
import { AnimeAvatar } from '@/components/avatar'
import { AnimeButton } from '@/components/button'
import { AnimeCard } from '@/components/card'
import { AnimeCheckbox } from '@/components/checkbox'
import { AnimeInput } from '@/components/input'
import { AnimeSlider } from '@/components/slider'
import { AnimeProgress } from '@/components/progress'
import { AnimeTabs } from '@/components/tabs'
import { AnimeToggle } from '@/components/toggle'
import { useAnimeToast } from '@/components/toast'
import { cn } from '@/lib/cn'
import { useReducedMotionControl } from '@/lib/reduced-motion'
import { AnimeCodeBlock } from '@/components/codeblock'
import { FiGithub } from 'react-icons/fi'
import { Section } from './Section'
import { AccentDropdown, AccentPicker, ThemeToggle } from './ThemeControls'
import { ClosingCta, FeatureGrid, QuickStart, ThemeStrip } from './HomeSections'
import { Reveal, RevealStagger } from './Reveal'
import { revealItem } from './revealVariants'
import { motion } from 'motion/react'
import { ThemesPage } from './ThemesPage'
import { ExamplesPage } from './ExamplesPage'
import {
  DialogExample,
  PopoverExample,
  RadioGroupExample,
  SelectExample,
  SheetExample,
  TooltipExample,
} from './CompositionExamples'
import {
  components,
  installCode,
  navSections,
  requirementsCode,
  sectionIds,
  type ComponentMeta,
} from './data'
import { ThemeProvider, useTheme } from '@/lib/theme'

function HeroPanel() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div aria-hidden="true" className="absolute -inset-4 -rotate-2 rounded-2xl border-2 border-line bg-lavender/40" />

      <div className="panel relative rotate-1 overflow-hidden">
        <div className="flex items-center justify-between border-b-2 border-line bg-accent px-4 py-2 text-accent-ink">
          <span className="text-[10px] font-bold uppercase tracking-[0.24em]">Project status</span>
          <span className="text-[11px] font-bold tracking-wider">SPRINT 06</span>
        </div>

        <div className="halftone p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="manga-title text-3xl">All systems go</p>
              <p className="mt-1 text-xs text-ink-soft">Three tasks left before launch.</p>
            </div>
            <span className="grid size-12 shrink-0 place-items-center rounded-xl border-2 border-line bg-gold shadow-manga-sm">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="size-6"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.6}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m5 12 4.5 4.5L19 7" />
              </svg>
            </span>
          </div>

          <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border-2 border-line bg-panel p-3">
            <AnimeToggle size="sm" label="Notifications" defaultChecked />
            <AnimeButton size="sm">Review</AnimeButton>
          </div>

          <div className="mt-3 h-2 overflow-hidden rounded-full border-2 border-line bg-paper-2">
            <div className="h-full w-3/5 bg-accent" />
          </div>
          <p className="mt-1 text-right text-[10px] font-bold tracking-wide text-ink-soft">
            3 of 5 tasks complete
          </p>
        </div>
      </div>

      <div className="panel absolute -left-4 -top-8 -rotate-6 bg-beni px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
        In progress
      </div>
      <div className="panel absolute -bottom-4 -right-4 rotate-3 bg-lavender px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em]">
        New
      </div>
    </div>
  )
}

function HomeOverview() {
  const navigate = useNavigate()

  return (
    <section className="border-b-2 border-line">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:py-16">
        <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-line pb-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-ink-soft">
              The library
            </p>
            <h2 className="manga-title mt-1 text-4xl">Fifteen primitives, one rhythm</h2>
            <p className="mt-1.5 max-w-xl text-sm leading-snug text-ink-soft">
              Every control shares the same spring physics, ink accents and keyboard behaviour.
            </p>
          </div>
          <AnimeButton variant="secondary" onClick={() => navigate('/components')}>
            Open components
          </AnimeButton>
        </div>

        </Reveal>

        <RevealStagger className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {components.map((component) => (
            <motion.div key={component.id} variants={revealItem}>
            <Link
              to={`/components/${component.id}`}
              className="panel group flex items-start gap-3 p-4 text-left transition-all duration-200 hover:-translate-y-1 hover:border-accent hover:shadow-manga-lg"
            >
              <span className="manga-title text-outline text-3xl leading-none">
                {component.index}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold">{component.name}</span>
                  <span className="jp text-[9px] font-bold tracking-wider text-ink-soft">
                    {component.jp}
                  </span>
                </span>
                <span className="mt-1 block text-xs leading-snug text-ink-soft">
                  {component.description}
                </span>
              </span>
            </Link>
            </motion.div>
          ))}
        </RevealStagger>
      </div>
    </section>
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
      importCode={meta.importCode}
      sourceFile={meta.sourceFile}
      sourceFiles={meta.sourceFiles}
    >
      {children}
    </Section>
  )
}

function TabsExample() {
  const [tab, setTab] = useState('home')
  return (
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
          The main workspace view. Switch tabs with the arrow keys.
        </div>
      </AnimeTabs.Content>
      <AnimeTabs.Content value="profile">
        <div className="panel p-4 text-sm">
          Display name, email and notification settings.
        </div>
      </AnimeTabs.Content>
    </AnimeTabs>
  )
}

function SliderExample() {
  const [volume, setVolume] = useState(64)
  const [zoom, setZoom] = useState(30)

  return (
    <div className="flex flex-col gap-6">
      <AnimeSlider
        label="Volume"
        value={volume}
        onValueChange={setVolume}
        showValue
        hint="Drag or use the arrow keys to adjust."
      />
      <AnimeSlider
        label="Zoom"
        size="sm"
        value={zoom}
        onValueChange={setZoom}
        showValue
        formatValue={(value) => `${value}%`}
      />
      <AnimeSlider label="Locked" defaultValue={40} disabled showValue />
    </div>
  )
}

function ProgressExample() {
  const [progress, setProgress] = useState(18)

  useEffect(() => {
    const id = window.setInterval(() => {
      setProgress((value) => (value >= 100 ? 0 : Math.min(100, value + 9)))
    }, 900)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="flex flex-col gap-5">
      <AnimeProgress
        label="Upload progress"
        value={progress}
        hint="Processing your files in the background."
      />
      <div className="flex flex-col gap-3">
        <AnimeProgress label="Storage" value={72} tone="sakura" size="sm" showValue={false} />
        <AnimeProgress label="Syncing" indeterminate tone="gold" size="sm" />
      </div>
      <div className="flex flex-wrap items-center gap-6">
        <AnimeProgress
          variant="circular"
          label="Storage"
          value={progress}
          tone="sakura"
          size="md"
        />
        <AnimeProgress
          variant="circular"
          label="Syncing"
          indeterminate
          tone="gold"
          size="sm"
        />
        <AnimeProgress variant="circular" label="Complete" value={72} size="lg" />
      </div>
    </div>
  )
}

function GalleryInner() {
  const { theme, setTheme, accent, setAccent } = useTheme()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [notifications, setNotifications] = useState(true)
  const [remember, setRemember] = useState(true)
  const [terms, setTerms] = useState(false)
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState<string>()
  const [menuOpen, setMenuOpen] = useState(false)
  const [componentQuery, setComponentQuery] = useState('')
  const location = useLocation()
  const navigate = useNavigate()
  const pathname = location.pathname
  const page = pathname.startsWith('/components')
    ? 'components'
    : pathname === '/themes'
      ? 'themes'
      : pathname === '/examples'
        ? 'examples'
        : 'home'
  const componentSlug = page === 'components' ? pathname.split('/')[2] : undefined
  const active = componentSlug && sectionIds.includes(componentSlug) ? componentSlug : 'components'
  const { reduced, setOverride } = useReducedMotionControl()
  const { toast } = useAnimeToast()

  const [
    buttonMeta,
    toggleMeta,
    checkboxMeta,
    inputMeta,
    tabsMeta,
    toastMeta,
    dialogMeta,
    sheetMeta,
    selectMeta,
    radioGroupMeta,
    tooltipMeta,
    popoverMeta,
    accordionMeta,
    avatarMeta,
    cardMeta,
    sliderMeta,
    progressMeta,
    codeblockMeta,
  ] = components

  const save = () => {
    setLoading(true)
    setSuccess(false)
    window.setTimeout(() => {
      setLoading(false)
      setSuccess(true)
      window.setTimeout(() => setSuccess(false), 1800)
    }, 1000)
  }

  useEffect(() => {
    const target =
      componentSlug && sectionIds.includes(componentSlug) ? componentSlug : undefined

    const frame = window.requestAnimationFrame(() => {
      if (target) {
        document.getElementById(target)?.scrollIntoView({ block: 'start' })
      } else {
        window.scrollTo({ top: 0 })
      }
    })

    return () => window.cancelAnimationFrame(frame)
  }, [componentSlug, pathname])

  const isKnownPath =
    pathname === '/' ||
    pathname === '/components' ||
    pathname === '/themes' ||
    pathname === '/examples' ||
    (page === 'components' && componentSlug !== undefined && sectionIds.includes(componentSlug))

  const sideLinkClass = (isActive: boolean) =>
    cn(
      'group flex items-center justify-between gap-2 rounded-lg border-2 px-2.5 py-1.5 text-sm font-semibold transition-colors',
      isActive
        ? 'border-line bg-accent text-accent-ink shadow-manga-sm'
        : 'border-transparent text-ink-soft hover:border-line hover:bg-panel hover:text-ink',
    )

  const sidebarQuery = componentQuery.trim().toLowerCase()
  const sidebarItems = components.filter(
    (component) =>
      !sidebarQuery ||
      [component.name, component.id, component.jp, component.tag].some((value) =>
        value.toLowerCase().includes(sidebarQuery),
      ),
  )
  const sidebarCount = sidebarItems.length

  const guideLinks = [
    { label: 'Overview', to: '/components', current: active === 'components' && !componentSlug },
    { label: 'Docs', to: '/components/get-started', current: active === 'get-started' },
    { label: 'Examples', to: '/examples', current: page === 'examples' },
  ]

  if (!isKnownPath) {
    return <Navigate to={page === 'components' ? '/components' : '/'} replace />
  }

  const navItems = [
    { label: 'Home', to: '/', current: page === 'home' },
    {
      label: 'Components',
      to: '/components',
      current: page === 'components' && componentSlug !== 'get-started',
    },
    { label: 'Themes', to: '/themes', current: page === 'themes' },
    { label: 'Examples', to: '/examples', current: page === 'examples' },
    {
      label: 'Docs',
      to: '/components/get-started',
      current: pathname === '/components/get-started',
    },
  ]

  const desktopNavItems = navItems

  return (
    <div id="top">
      <header className="sticky top-0 z-50 border-b-2 border-line bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-3">
          <Link
            to="/"
            aria-label="Sakura UI home"
            className="flex shrink-0 items-center gap-2.5 text-left"
          >
            <span className="jp grid size-9 place-items-center rounded-lg border-2 border-line bg-accent text-lg font-black text-accent-ink shadow-manga-sm">
              桜
            </span>
            <span className="leading-none whitespace-nowrap">
              <span className="manga-title block text-lg">Sakura UI</span>
              <span className="jp block text-[9px] tracking-[0.3em] text-ink-soft">
                サクラ・ユーアイ
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {desktopNavItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                aria-current={item.current ? 'page' : undefined}
                className={cn(
                  'group relative rounded-lg px-3.5 py-1.5 text-sm font-semibold outline-none transition-colors duration-200',
                  item.current ? 'text-ink' : 'text-ink-soft hover:text-ink',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-0 rounded-lg border-2 transition-all duration-200',
                    item.current
                      ? 'border-line bg-panel shadow-manga-sm'
                      : 'border-transparent bg-transparent group-hover:-translate-y-0.5 group-hover:border-line group-hover:bg-panel group-hover:shadow-manga-sm',
                  )}
                />
                <span className="relative">{item.label}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute -bottom-px left-3.5 right-3.5 h-[3px] origin-left rounded-full bg-accent transition-transform duration-200',
                    item.current ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                  )}
                />
              </Link>
            ))}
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
            <AccentDropdown accent={accent} onChange={setAccent} className="hidden sm:flex" />
            <ThemeToggle theme={theme} onChange={setTheme} />
            <a
              href="https://github.com/DylanZM/sakura-ui"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub repository"
              className="hidden size-9 place-items-center rounded-xl border-2 border-line bg-panel text-ink shadow-manga-sm transition-colors hover:bg-accent hover:text-accent-ink sm:grid"
            >
              <FiGithub className="size-4" />
            </a>
            <button
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="grid size-9 place-items-center rounded-xl border-2 border-line bg-panel text-ink shadow-manga-sm transition-colors hover:bg-accent hover:text-accent-ink lg:hidden"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.4}
                strokeLinecap="round"
              >
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6 6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen ? (
          <nav
            aria-label="Mobile"
            className="border-t-2 border-line bg-paper px-5 py-3 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={item.current ? 'page' : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    'rounded-lg border-2 px-3 py-2 text-sm font-semibold transition-colors',
                    item.current
                      ? 'border-line bg-accent text-accent-ink'
                      : 'border-line bg-panel text-ink-soft hover:text-ink',
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href="https://github.com/DylanZM/sakura-ui"
                target="_blank"
                rel="noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 rounded-lg border-2 border-line bg-panel px-3 py-2 text-sm font-semibold text-ink-soft hover:text-ink"
              >
                <FiGithub className="size-4" />
                GitHub
              </a>
            </div>
          </nav>
        ) : null}
      </header>

      {page === 'home' ? (
        <>
      <section className="relative overflow-hidden border-b-2 border-line">
        <div aria-hidden="true" className="speedlines absolute inset-0 opacity-60" />
        <div aria-hidden="true" className="halftone absolute inset-0 opacity-20" />
        <div className="sakura-rain" aria-hidden="true">
          <span className="sakura-petal" />
          <span className="sakura-petal" />
          <span className="sakura-petal" />
          <span className="sakura-petal" />
          <span className="sakura-petal" />
          <span className="sakura-petal" />
          <span className="sakura-petal" />
          <span className="sakura-petal" />
          <span className="sakura-petal" />
          <span className="sakura-petal" />
        </div>
        <div aria-hidden="true" className="seigaiha-wave" />

        <Reveal className="relative z-10 mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[1.08fr_0.92fr] lg:items-center [&>*]:min-w-0">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-line bg-panel px-3 py-1 text-xs font-bold shadow-manga-sm">
              <span className="size-2 rounded-full bg-accent" />
              v0.2 · Component library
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

            <div className="mt-4 max-w-xl min-w-0">
              <AnimeCodeBlock
                code={`npx @dylanzm/sakura-ui init
npx @dylanzm/sakura-ui add button`}
                language="bash"
                showLanguage={false}
                showLineNumbers={false}
                packageManagers={[
                  {
                    name: 'npm',
                    command: `npx @dylanzm/sakura-ui init
npx @dylanzm/sakura-ui add button`,
                  },
                  {
                    name: 'pnpm',
                    command: `pnpm dlx @dylanzm/sakura-ui init
pnpm dlx @dylanzm/sakura-ui add button`,
                  },
                  {
                    name: 'yarn',
                    command: `yarn dlx @dylanzm/sakura-ui init
yarn dlx @dylanzm/sakura-ui add button`,
                  },
                  {
                    name: 'bun',
                    command: `bunx @dylanzm/sakura-ui init
bunx @dylanzm/sakura-ui add button`,
                  },
                ]}
              />
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <AnimeButton size="lg" onClick={() => navigate('/components')}>
                Browse components
              </AnimeButton>
              <AnimeButton
                size="lg"
                variant="secondary"
                icon={<FiGithub className="size-5" />}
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
      </Reveal>
      </section>
          <HomeOverview />
          <FeatureGrid />
          <QuickStart />
          <ThemeStrip />
          <ClosingCta />
        </>
      ) : page === 'components' ? (
      <div className="mx-auto max-w-7xl px-5 lg:grid lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-10">
        <aside className="hidden lg:block">
          <div className="no-scrollbar sticky top-24 max-h-[calc(100dvh-12rem)] overflow-y-auto overscroll-contain py-12 pr-2">
            <div className="px-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-ink-soft">
                Documentation
              </p>
              <p className="manga-title mt-1 text-xl leading-none">Components</p>
            </div>

            <div className="relative mt-4">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-ink-soft"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                strokeLinecap="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                type="search"
                value={componentQuery}
                onChange={(event) => setComponentQuery(event.target.value)}
                placeholder="Search components"
                aria-label="Search components"
                className="w-full rounded-lg border-2 border-line bg-panel py-1.5 pl-8 pr-2 text-xs font-semibold text-ink shadow-manga-sm outline-none transition-colors placeholder:text-ink-soft/70 focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sakura"
              />
            </div>

            <nav aria-label="Documentation" className="mt-5 flex flex-col gap-5">
              <div>
                <p className="mb-1.5 px-2 text-[10px] font-bold uppercase tracking-[0.24em] text-ink-soft">
                  Get started
                </p>
                <ul className="flex flex-col gap-0.5">
                  {guideLinks.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className={sideLinkClass(link.current)}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="mb-1.5 px-2 text-[10px] font-bold uppercase tracking-[0.24em] text-ink-soft">
                  Components
                </p>

                <ul className="flex flex-col gap-0.5">
                  {sidebarItems.map((component) => (
                    <li key={component.id}>
                      <Link
                        to={`/components/${component.id}`}
                        className={sideLinkClass(active === component.id)}
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <span className="text-[10px] font-bold opacity-50">
                            {component.index}
                          </span>
                          <span className="truncate">{component.name}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                {sidebarCount === 0 ? (
                  <p className="px-2 py-3 text-xs leading-snug text-ink-soft">
                    No components match “{componentQuery}”.
                  </p>
                ) : null}
              </div>
            </nav>

            <div className="mt-8 rounded-xl border-2 border-line bg-panel p-3 shadow-manga-sm">
              <p className="manga-title text-base">Open code</p>
              <p className="mt-1 text-[11px] leading-snug text-ink-soft">
                Copy the source, then edit it like your own.
              </p>
              <a
                href="https://github.com/DylanZM/sakura-ui"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-accent hover:underline"
              >
                <FiGithub className="size-3.5" />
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
                  <Link
                    key={section.id}
                    to={section.id === 'components' ? '/components' : `/components/${section.id}`}
                    className={cn(
                      'shrink-0 rounded-full border-2 px-3 py-1 text-xs font-bold transition-colors',
                      active === section.id
                        ? 'border-line bg-accent text-accent-ink'
                        : 'border-line bg-panel text-ink-soft',
                    )}
                  >
                    {section.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-14 py-10 lg:py-12">
            {componentSlug === undefined ? (
            <section id="components" className="scroll-mt-28">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-line pb-3">
                <div>
                  <h2 className="manga-title text-3xl">Components</h2>
                  <p className="jp text-[11px] tracking-[0.24em] text-ink-soft">コンポーネント</p>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {components.map((component) => (
                  <Link
                    key={component.id}
                    to={`/components/${component.id}`}
                    className="panel group flex items-start gap-3 p-4 transition-transform hover:-translate-y-0.5"
                  >
                    <span className="manga-title text-outline text-3xl leading-none">
                      {component.index}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold">{component.name}</span>
                        <span className="jp text-[9px] font-bold tracking-wider text-ink-soft">
                          {component.jp}
                        </span>
                      </span>
                      <span className="mt-1 block text-xs leading-snug text-ink-soft">
                        {component.description}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
            ) : null}

            {componentSlug === 'button' ? (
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
            ) : null}

            {componentSlug === 'toggle' ? (
            <ComponentSection meta={toggleMeta}>
              <div className="flex flex-col gap-5">
                <AnimeToggle
                  label="Notifications"
                  description="Get notified about new activity"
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
            ) : null}

            {componentSlug === 'checkbox' ? (
            <ComponentSection meta={checkboxMeta}>
              <div className="flex flex-col gap-5">
                <AnimeCheckbox
                  label="Remember me"
                  checked={remember}
                  onCheckedChange={setRemember}
                />
                <AnimeCheckbox
                  label="I accept the terms"
                  description="You can change this at any time"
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
            ) : null}

            {componentSlug === 'input' ? (
            <ComponentSection meta={inputMeta}>
              <div className="flex flex-col gap-5">
                <AnimeInput label="Name" placeholder="Type something..." hint="Shown on your profile." />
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
                    if (!email.includes('@')) setEmailError('Enter a valid email address')
                  }}
                />
                <AnimeInput label="Password" type="password" size="sm" placeholder="••••••" />
              </div>
            </ComponentSection>
            ) : null}

            {componentSlug === 'tabs' ? (
            <ComponentSection meta={tabsMeta}>
              <TabsExample />
            </ComponentSection>
            ) : null}

            {componentSlug === 'toast' ? (
            <ComponentSection meta={toastMeta}>
              <div className="flex flex-wrap items-center gap-3">
                <AnimeButton
                  variant="secondary"
                  onClick={() =>
                    toast({
                      title: 'Changes saved',
                      description: 'Your profile is up to date.',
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
                      title: 'Request failed',
                      description: 'Check your connection and try again.',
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
                      title: 'Plan upgraded',
                      description: "You're now on the Team plan.",
                      tone: 'gold',
                      icon: '★',
                    })
                  }
                >
                  Upgrade
                </AnimeButton>
                <AnimeButton
                  variant="ghost"
                  onClick={() =>
                    toast({
                      title: 'Workspace update',
                      description: 'The new dashboard is live for everyone.',
                      tone: 'lavender',
                    })
                  }
                >
                  Message
                </AnimeButton>
              </div>
            </ComponentSection>
            ) : null}

            {componentSlug === 'dialog' ? (
            <ComponentSection meta={dialogMeta}>
              <DialogExample />
            </ComponentSection>
            ) : null}

            {componentSlug === 'sheet' ? (
            <ComponentSection meta={sheetMeta}>
              <SheetExample />
            </ComponentSection>
            ) : null}

            {componentSlug === 'select' ? (
            <ComponentSection meta={selectMeta}>
              <SelectExample />
            </ComponentSection>
            ) : null}

            {componentSlug === 'radio-group' ? (
            <ComponentSection meta={radioGroupMeta}>
              <RadioGroupExample />
            </ComponentSection>
            ) : null}

            {componentSlug === 'tooltip' ? (
            <ComponentSection meta={tooltipMeta}>
              <TooltipExample />
            </ComponentSection>
            ) : null}

            {componentSlug === 'popover' ? (
            <ComponentSection meta={popoverMeta}>
              <PopoverExample />
            </ComponentSection>
            ) : null}

            {componentSlug === 'accordion' ? (
            <ComponentSection meta={accordionMeta}>
              <AnimeAccordion defaultValue="one">
                <AnimeAccordion.Item value="one">
                  <AnimeAccordion.Trigger>First panel</AnimeAccordion.Trigger>
                  <AnimeAccordion.Content>
                    Each panel opens and closes with a spring animation.
                  </AnimeAccordion.Content>
                </AnimeAccordion.Item>
                <AnimeAccordion.Item value="two">
                  <AnimeAccordion.Trigger>Second panel</AnimeAccordion.Trigger>
                  <AnimeAccordion.Content>
                    Open one item at a time, or allow several.
                  </AnimeAccordion.Content>
                </AnimeAccordion.Item>
              </AnimeAccordion>
            </ComponentSection>
            ) : null}

            {componentSlug === 'avatar' ? (
            <ComponentSection meta={avatarMeta}>
              <div className="flex flex-wrap items-center gap-4">
                <AnimeAvatar size="sm" fallback="桜" />
                <AnimeAvatar size="md" fallback="AK" status="online" />
                <AnimeAvatar size="lg" fallback="ME" status="busy" />
                <AnimeAvatar size="xl" fallback="UI" status="offline" />
              </div>
            </ComponentSection>
            ) : null}

            {componentSlug === 'card' ? (
            <ComponentSection meta={cardMeta}>
              <div className="grid gap-4 sm:grid-cols-2">
                <AnimeCard title="Release notes" description="What changed in this version." interactive>
                  Version 0.2 adds sliders and progress indicators.
                </AnimeCard>
                <AnimeCard title="Usage this month" variant="accent">
                  You've used 62% of your monthly limit.
                </AnimeCard>
              </div>
            </ComponentSection>
            ) : null}

            {componentSlug === 'slider' ? (
            <ComponentSection meta={sliderMeta}>
              <SliderExample />
            </ComponentSection>
            ) : null}

            {componentSlug === 'progress' ? (
            <ComponentSection meta={progressMeta}>
              <ProgressExample />
            </ComponentSection>
            ) : null}

            {componentSlug === 'codeblock' ? (
            <ComponentSection meta={codeblockMeta}>
              <div className="flex flex-col gap-5">
                <AnimeCodeBlock
                  label="save.tsx"
                  language="tsx"
                  showLineNumbers
                  code={`import { AnimeButton } from './components/button'

export function Save() {
  return <AnimeButton onClick={save}>Save</AnimeButton>
}`}
                />
              </div>
            </ComponentSection>
            ) : null}

            {componentSlug === 'get-started' ? (
            <section id="get-started" className="scroll-mt-28 border-t-2 border-line pt-10">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-ink-soft">
                    Guide
                  </p>
                  <h2 className="manga-title mt-1 text-3xl">Setup</h2>
                  <p className="jp text-[11px] tracking-[0.24em] text-ink-soft">はじめよう</p>
                </div>
              </div>

              <Reveal>
              <div className="mt-6 rounded-2xl border-2 border-line bg-paper-2/50 p-4 sm:p-5">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-ink-soft">
                      Before you start
                    </p>
                    <h3 className="manga-title mt-1 text-xl">Requirements</h3>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 md:grid-cols-3">
                  {[
                    ['Runtime', 'React 18.3+ or 19 with react-dom already installed.'],
                    ['Styling', 'Tailwind CSS v4 connected to a global CSS entry.'],
                    ['Tooling', 'Node.js 18+ and npm, pnpm, yarn or bun.'],
                  ].map(([title, text]) => (
                    <div key={title} className="rounded-xl border-2 border-line bg-panel p-3">
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-soft">
                        {title}
                      </p>
                      <p className="mt-1 text-xs leading-snug">{text}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(360px,0.8fr)] xl:items-start">
                  <div className="rounded-xl border-2 border-line bg-panel p-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-soft">
                      Vite setup checklist
                    </p>
                    <ol className="mt-3 grid gap-2.5">
                      {[
                        <span key="install">
                          Install Tailwind v4 with the command on the right.
                        </span>,
                        <span key="vite">
                          Add{' '}
                          <code className="font-mono font-bold text-ink">tailwindcss()</code> to{' '}
                          <code className="font-mono font-bold text-ink">vite.config.ts</code>.
                        </span>,
                        <span key="css">
                          Import Tailwind in your CSS entry with{' '}
                          <code className="font-mono font-bold text-ink">
                            @import 'tailwindcss';
                          </code>
                        </span>,
                        <span key="cli">
                          Run{' '}
                          <code className="font-mono font-bold text-ink">
                            npx @dylanzm/sakura-ui init
                          </code>{' '}
                          once, then add components.
                        </span>,
                      ].map((step, index) => (
                        <li
                          key={index}
                          className="flex gap-2.5 text-xs leading-snug text-ink-soft"
                        >
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border-2 border-line bg-accent text-[9px] font-black text-accent-ink">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                    <p className="mt-3 border-t-2 border-line pt-3 text-[11px] leading-snug text-ink-soft">
                      Not using Vite? Keep your existing Tailwind v4 setup and skip steps 1–2.
                    </p>
                  </div>

                  <div className="grid gap-3">
                    <AnimeCodeBlock
                      code={requirementsCode}
                      label="terminal"
                      language="bash"
                      showLanguage={false}
                      showLineNumbers={false}
                      packageManagers={[
                        { name: 'npm', command: 'npm install tailwindcss @tailwindcss/vite' },
                        { name: 'pnpm', command: 'pnpm add tailwindcss @tailwindcss/vite' },
                        { name: 'yarn', command: 'yarn add tailwindcss @tailwindcss/vite' },
                        { name: 'bun', command: 'bun add tailwindcss @tailwindcss/vite' },
                      ]}
                    />
                    <div className="rounded-xl border-2 border-line bg-panel p-3 text-[11px] leading-snug text-ink-soft">
                      <p className="font-bold text-ink">The CLI handles runtime packages.</p>
                      <p className="mt-1">
                        <code className="font-mono font-bold text-ink">motion</code>,{' '}
                        <code className="font-mono font-bold text-ink">clsx</code>,{' '}
                        <code className="font-mono font-bold text-ink">tailwind-merge</code>,{' '}
                        <code className="font-mono font-bold text-ink">lucide</code> and the Radix
                        primitives are installed automatically. Components ship as{' '}
                        <code className="font-mono font-bold text-ink">.tsx</code>, so TypeScript is
                        recommended.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              </Reveal>

              <Reveal>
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
                <AnimeCodeBlock code={installCode} label="root.tsx" />
              </div>
              </Reveal>

              <Reveal>
              <div className="mt-4 grid gap-3 rounded-2xl border-2 border-line bg-paper-2/50 p-4 sm:grid-cols-[1fr_auto] sm:items-center">
                <div>
                  <p className="text-sm font-bold">Only need one component?</p>
                  <p className="mt-1 text-xs leading-snug text-ink-soft">
                    <code className="font-mono font-bold text-ink">init</code> sets up the shared
                    helpers and styles in{' '}
                    <code className="font-mono font-bold text-ink">src/components/sakura-ui</code>{' '}
                    once; each <code className="font-mono font-bold text-ink">add</code> drops just
                    that component into{' '}
                    <code className="font-mono font-bold text-ink">src/components</code>, so you can
                    edit it like your own code.
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-ink-soft">
                    npx @dylanzm/sakura-ui add button
                  </p>
                </div>
              </div>
              </Reveal>
            </section>
            ) : null}

          </div>
        </main>
      </div>
      ) : page === 'themes' ? (
        <ThemesPage key={accent} accent={accent} theme={theme} />
      ) : (
        <ExamplesPage />
      )}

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
          <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-bold text-ink-soft">
            <Link to="/components" className="hover:text-accent">
              Components
            </Link>
            <Link to="/themes" className="hover:text-accent">
              Themes
            </Link>
            <Link to="/examples" className="hover:text-accent">
              Examples
            </Link>
            <Link to="/components/get-started" className="hover:text-accent">
              Setup
            </Link>
          </nav>
          <p className="jp text-xs text-ink-soft">アニメ・漫画スタイル</p>
          <button
            type="button"
            onClick={() =>
              window.open('https://github.com/DylanZM/sakura-ui', '_blank', 'noopener,noreferrer')
            }
            className="inline-flex items-center gap-1.5 text-xs font-bold text-ink-soft transition-colors hover:text-accent"
          >
            <FiGithub className="size-4" />
            GitHub ↗
          </button>
        </div>
      </footer>
    </div>
  )
}

export function Gallery() {
  return (
    <ThemeProvider>
      <GalleryInner />
    </ThemeProvider>
  )
}
