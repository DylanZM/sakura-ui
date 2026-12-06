import { Link, useNavigate } from 'react-router-dom'
import { AnimeButton } from '@/components/button'
import { AnimeCheckbox } from '@/components/checkbox'
import { AnimeCodeBlock } from '@/components/codeblock'
import { AnimeToggle } from '@/components/toggle'
import { installCode } from './data'
import { AccentPicker, ThemeToggle } from './ThemeControls'
import type { Accent, Theme } from './theme'

const features = [
  {
    title: 'Motion with intent',
    jp: '動き',
    text: 'Springs, squash and canvas ink answer every press, toggle and keystroke.',
    icon: (
      <path d="M4 15c3.5 0 3.5-6 7-6s3.5 6 7 6" />
    ),
  },
  {
    title: 'Accessible by default',
    jp: '使いやすさ',
    text: 'Keyboard paths, ARIA wiring and a real reduced-motion route ship with each control.',
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M7 9h4M7 13h7M7 17h3" />
      </>
    ),
  },
  {
    title: 'Five accents, two themes',
    jp: '色',
    text: 'Swap one token or use the presets. Paper and ink palettes keep the contrast honest.',
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 4v16M4 12h16" />
      </>
    ),
  },
  {
    title: 'Typed end to end',
    jp: '型',
    text: 'Props, refs and variants are typed, so the editor knows the API before you do.',
    icon: (
      <>
        <path d="M8 5 4 12l4 7M16 5l4 7-4 7" />
        <path d="M13 4l-2 16" />
      </>
    ),
  },
  {
    title: 'Canvas VFX',
    jp: '演出',
    text: 'Slashes, shards, dust and onomatopoeia draw on one canvas layer, not a pile of DOM nodes.',
    icon: (
      <>
        <path d="M4 20 20 4" />
        <path d="M7 4h4M4 7v4M17 20h4M20 17v-4" />
      </>
    ),
  },
  {
    title: 'Package or copy',
    jp: '導入',
    text: 'Install the whole library, or pull a single component and its helpers with the CLI.',
    icon: (
      <>
        <path d="M12 3v12" />
        <path d="m7 10 5 5 5-5" />
        <path d="M5 20h14" />
      </>
    ),
  },
]

export function FeatureGrid() {
  return (
    <section className="border-b-2 border-line">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-line pb-4">
          <div>
            <h2 className="manga-title text-3xl sm:text-4xl">Built like a manga panel</h2>
            <p className="jp mt-1 text-[11px] tracking-[0.24em] text-ink-soft">漫画の設計</p>
          </div>
          <p className="max-w-md text-sm leading-snug text-ink-soft">
            The same spring language runs through every control: fast feedback, a clear state
            change and one loud moment when the action deserves it.
          </p>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="panel flex items-start gap-3 p-4 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl border-2 border-line bg-paper-2 shadow-manga-sm">
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {feature.icon}
                </svg>
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-2">
                  <span className="text-sm font-bold">{feature.title}</span>
                  <span className="jp rounded-full border border-line/30 px-1.5 text-[9px] tracking-wider text-ink-soft">
                    {feature.jp}
                  </span>
                </span>
                <span className="mt-1 block text-xs leading-snug text-ink-soft">
                  {feature.text}
                </span>
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function QuickStart() {
  const navigate = useNavigate()

  return (
    <section className="border-b-2 border-line bg-paper-2/40">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:py-16 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div>
          <h2 className="manga-title text-3xl sm:text-4xl">Start in one panel</h2>
          <p className="jp mt-1 text-[11px] tracking-[0.24em] text-ink-soft">はじめよう</p>
          <ol className="mt-5 grid gap-3">
            {[
              ['Install the package', 'npm install sakura-ui'],
              ['Wrap the providers', 'ReducedMotion, Fx and Toast'],
              ['Import the styles', "import 'sakura-ui/style.css'"],
            ].map(([title, detail]) => (
              <li key={title} className="flex items-start gap-3">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border-2 border-line bg-accent text-[10px] font-black text-accent-ink">
                  ✓
                </span>
                <span>
                  <span className="block text-sm font-bold">{title}</span>
                  <span className="block font-mono text-[11px] text-ink-soft">{detail}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex flex-wrap gap-2">
            <AnimeButton onClick={() => navigate('/components/get-started')}>Read setup</AnimeButton>
            <AnimeButton variant="secondary" onClick={() => navigate('/components')}>
              Browse components
            </AnimeButton>
          </div>
        </div>

        <div className="grid gap-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <AnimeCodeBlock
              code="npm install sakura-ui"
              label="terminal"
              language="bash"
              showLanguage={false}
              showLineNumbers={false}
            />
            <AnimeCodeBlock
              code="npx sakura-ui add button"
              label="or one component"
              language="bash"
              showLanguage={false}
              showLineNumbers={false}
            />
          </div>
          <AnimeCodeBlock code={installCode} label="root.tsx" />
        </div>
      </div>
    </section>
  )
}

export function ThemeStrip({
  accent,
  onAccentChange,
  theme,
  onThemeChange,
}: {
  accent: Accent
  onAccentChange: (accent: Accent) => void
  theme: Theme
  onThemeChange: (theme: Theme) => void
}) {
  return (
    <section className="border-b-2 border-line">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-line pb-4">
          <div>
            <h2 className="manga-title text-3xl sm:text-4xl">Five accents, one ink</h2>
            <p className="jp mt-1 text-[11px] tracking-[0.24em] text-ink-soft">色の切り替え</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <AccentPicker accent={accent} onChange={onAccentChange} />
            <ThemeToggle theme={theme} onChange={onThemeChange} />
          </div>
        </div>

        <div className="mt-6 grid gap-3 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="panel p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <AnimeButton>Save</AnimeButton>
              <AnimeButton variant="secondary">Cancel</AnimeButton>
              <AnimeToggle label="Motion" defaultChecked />
              <AnimeCheckbox label="Remember" defaultChecked />
            </div>
            <p className="mt-5 text-xs leading-snug text-ink-soft">
              Every control reads the same accent tokens. Change the accent here and the whole
              preview follows without a reload.
            </p>
          </div>

          <div className="panel flex flex-col gap-3 p-6 sm:p-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-ink-soft">
              Token recipe
            </p>
            <AnimeCodeBlock
              code={`:root {
  --accent: #ff4d8d;
  --accent-ink: #ffffff;
  --line: #16151a;
}`}
              label="tokens.css"
              language="css"
              showLineNumbers={false}
            />
            <Link
              to="/themes"
              className="mt-auto inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:underline"
            >
              Open themes ↗
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ClosingCta() {
  const navigate = useNavigate()

  return (
    <section className="border-b-2 border-line">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-5 py-12 sm:py-14">
        <div>
          <h2 className="manga-title text-3xl sm:text-4xl">Ready to ink your interface?</h2>
          <p className="jp mt-1 text-[11px] tracking-[0.24em] text-ink-soft">さあ、描こう</p>
          <p className="mt-2 max-w-lg text-sm leading-snug text-ink-soft">
            Start with the primitives, then compose them into panels, forms and notifications that
            actually feel like your product.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <AnimeButton size="lg" onClick={() => navigate('/components')}>
            Browse components
          </AnimeButton>
          <AnimeButton size="lg" variant="secondary" onClick={() => navigate('/examples')}>
            See examples
          </AnimeButton>
        </div>
      </div>
    </section>
  )
}
