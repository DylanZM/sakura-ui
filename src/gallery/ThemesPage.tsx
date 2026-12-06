import { useState } from 'react'
import { AnimeButton } from '@/components/button'
import { AnimeCheckbox } from '@/components/checkbox'
import { AnimeCodeBlock } from '@/components/codeblock'
import { AnimeInput } from '@/components/input'
import { AnimeToggle } from '@/components/toggle'
import { cn } from '@/lib/cn'
import { accents, type Accent, type Theme } from './theme'
import { Reveal, RevealStagger } from './Reveal'
import { revealItem } from './revealVariants'
import { motion } from 'motion/react'

export function ThemesPage({ accent, theme }: { accent: Accent; theme: Theme }) {
  const [previewAccent, setPreviewAccent] = useState<Accent>(accent)
  return (
    <div className="mx-auto max-w-7xl px-5 py-12">
      <Reveal>
      <header className="border-b-2 border-line pb-5">
        <h1 className="manga-title text-5xl sm:text-6xl">Themes</h1>
        <p className="jp mt-2 text-[11px] tracking-[0.3em] text-ink-soft">テーマ</p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">
          One accent token moves every control. Paper keeps the ink warm, ink flips the lights,
          and the five presets stay contrast-safe in both.
        </p>
      </header>
      </Reveal>

      <section className="mt-8">
        <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="manga-title text-2xl">Accent presets</h2>
          <p className="text-[11px] text-ink-soft">Preview only. The header sets the page.</p>
        </div>
        </Reveal>

        <RevealStagger className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {accents.map((option) => (
            <motion.button
              key={option.name}
              variants={revealItem}
              type="button"
              aria-pressed={previewAccent === option.name}
              onClick={() => setPreviewAccent(option.name)}
              className={cn(
                'panel flex items-center gap-3 p-4 text-left transition-all duration-200 hover:-translate-y-0.5',
                previewAccent === option.name && 'border-accent shadow-manga-lg',
              )}
            >
              <span
                aria-hidden="true"
                className="size-9 shrink-0 rounded-full border-2 border-line"
                style={{ background: `var(--accent-${option.name})` }}
              />
              <span className="min-w-0">
                <span className="block text-sm font-bold">{option.label}</span>
                <span className="block truncate font-mono text-[10px] text-ink-soft">
                  --accent-{option.name}
                </span>
              </span>
            </motion.button>
          ))}
        </RevealStagger>
      </section>

      <Reveal>
      <section className="mt-10 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="panel p-6 sm:p-8" data-accent={previewAccent} data-theme={theme}>
          <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-line pb-4">
            <div>
              <h2 className="manga-title text-2xl">Live panel</h2>
              <p className="mt-1 text-xs text-ink-soft">
                {theme === 'ink' ? 'Ink' : 'Paper'} theme with the{' '}
                {accents.find((item) => item.name === previewAccent)?.label} accent.
              </p>
            </div>
            <span className="jp rounded-full border-2 border-line bg-paper-2 px-2 py-0.5 text-[10px] font-bold tracking-wider">
              {previewAccent}
            </span>
          </div>

          <div className="mt-5 grid gap-5">
            <div className="flex flex-wrap items-center gap-3">
              <AnimeButton>Confirm</AnimeButton>
              <AnimeButton variant="secondary">Cancel</AnimeButton>
              <AnimeButton variant="danger">Delete</AnimeButton>
              <AnimeButton variant="ghost">Skip</AnimeButton>
            </div>

            <AnimeInput label="Email" type="email" placeholder="you@example.com" hint="Ink dust included." />

            <div className="flex flex-wrap items-center gap-6">
              <AnimeToggle label="Notifications" defaultChecked />
              <AnimeCheckbox label="Remember me" defaultChecked />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="panel flex flex-col gap-3 p-5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-ink-soft">
                Global setup
              </p>
              <p className="mt-1 text-xs leading-snug text-ink-soft">
                The header accent and theme control the whole page. The presets above only
                preview the Live panel.
              </p>
            </div>
            <AnimeCodeBlock
              code={`<ThemeProvider defaultAccent="${previewAccent}" defaultTheme="${theme}">\n  <App />\n</ThemeProvider>`}
              label="root.tsx"
              language="tsx"
              showLineNumbers={false}
            />
          </div>
        </div>
      </section>
      </Reveal>
    </div>
  )
}
