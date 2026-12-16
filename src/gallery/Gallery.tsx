import { useEffect, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { AnimeButton } from '@/components/button'
import { AnimeToggle } from '@/components/toggle'
import { useAnimeToast } from '@/components/toast'
import { cn } from '@/lib/cn'
import { useReducedMotionControl } from '@/lib/reduced-motion'
import { AnimeCodeBlock } from '@/components/codeblock'
import { FiGithub } from 'react-icons/fi'
import { AccentDropdown, AccentPicker, ThemeToggle } from './ThemeControls'
import { ClosingCta, FeatureGrid, QuickStart, ThemeStrip } from './HomeSections'
import { Reveal, RevealStagger } from './Reveal'
import { revealItem } from './revealVariants'
import { motion } from 'motion/react'
import { ThemesPage } from './ThemesPage'
import { ExamplesPage } from './ExamplesPage'
import { GallerySidebar } from './GallerySidebar'
import { SetupGuide } from './SetupGuide'
import { ComponentDemo } from './ComponentDemos'
import {
  components,
  navSections,
  sectionIds,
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
            <h2 className="manga-title mt-1 text-4xl">Twenty-three primitives, one rhythm</h2>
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
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="text-sm font-bold">{component.name}</span>
                    {component.isNew ? (
                      <span className="inline-flex shrink-0 items-center rounded-full border-2 border-line bg-accent px-1.5 py-px text-[8px] font-black uppercase tracking-[0.1em] text-accent-ink">
                        New
                      </span>
                    ) : null}
                    {component.isUpdated ? (
                      <span className="inline-flex shrink-0 items-center rounded-full border-2 border-line bg-gold px-1.5 py-px text-[8px] font-black uppercase tracking-[0.1em] text-[#16151a]">
                        Updated
                      </span>
                    ) : null}
                  </span>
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

  const save = () => {
    setLoading(true)
    setSuccess(false)
    window.setTimeout(() => {
      setLoading(false)
      setSuccess(true)
      window.setTimeout(() => setSuccess(false), 1800)
    }, 1000)
  }

  const ctx = {
    loading,
    success,
    save,
    notifications,
    setNotifications,
    remember,
    setRemember,
    terms,
    setTerms,
    email,
    setEmail,
    emailError,
    setEmailError,
    toast,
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
        <GallerySidebar
          componentQuery={componentQuery}
          setComponentQuery={setComponentQuery}
          sidebarItems={sidebarItems}
          sidebarCount={sidebarCount}
          guideLinks={guideLinks}
          sideLinkClass={sideLinkClass}
          active={active}
        />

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
                        <span className="flex min-w-0 items-center gap-2">
                          <span className="text-sm font-bold">{component.name}</span>
                          {component.isNew ? (
                            <span className="inline-flex shrink-0 items-center rounded-full border-2 border-line bg-accent px-1.5 py-px text-[8px] font-black uppercase tracking-[0.1em] text-accent-ink">
                              New
                            </span>
                          ) : null}
                          {component.isUpdated ? (
                            <span className="inline-flex shrink-0 items-center rounded-full border-2 border-line bg-gold px-1.5 py-px text-[8px] font-black uppercase tracking-[0.1em] text-[#16151a]">
                              Updated
                            </span>
                          ) : null}
                        </span>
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

            <ComponentDemo slug={componentSlug} ctx={ctx} />
            {componentSlug === 'get-started' ? <SetupGuide /> : null}

          </div>
        </main>
      </div>
      ) : page === 'themes' ? (
        <ThemesPage key={accent} accent={accent} theme={theme} />
      ) : (
        <ExamplesPage />
      )}

      {page !== 'components' ? (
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
            <FiGithub className="size-4" />
            GitHub ↗
          </button>
        </div>
      </footer>
      ) : null}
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
