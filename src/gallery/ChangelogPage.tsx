import { Reveal, RevealStagger } from './Reveal'
import { revealItem } from './revealVariants'
import { motion } from 'motion/react'
const releases = [
  {
    version: 'v0.2.0',
    label: 'Current',
    title: 'More panels',
    text: 'Composition arrives: overlays, selection and denser layouts share the same ink and springs.',
    items: [
      'AnimeDialog and AnimeSheet for interrupted tasks.',
      'AnimeSelect and AnimeRadioGroup for longer forms.',
      'AnimeTooltip and AnimePopover for contextual actions.',
      'A Figma kit with token names that match the CSS variables.',
      'Reduced-motion and keyboard support across every new overlay.',
    ],
  },
  {
    version: 'v0.1.0',
    label: 'Previous',
    title: 'First ink',
    text: 'The first public pass: six primitives, one motion language and a CLI for single components.',
    items: [
      'AnimeButton, AnimeToggle, AnimeCheckbox, AnimeInput, AnimeTabs and AnimeToast.',
      'Five accent presets plus paper and ink themes.',
      'Canvas VFX for slashes, shards, dust and onomatopoeia.',
      'npx sakura-ui add <component> copies a component and its helpers.',
      'Docs with package, single-component and manual installation paths.',
    ],
  },
]


export function ChangelogPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-12">
      <Reveal>
      <header className="border-b-2 border-line pb-5">
        <h1 className="manga-title text-5xl sm:text-6xl">Changelog</h1>
        <p className="jp mt-2 text-[11px] tracking-[0.3em] text-ink-soft">更新履歴</p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">
          What shipped, what changed and what is waiting for the next panel.
        </p>
      </header>
      </Reveal>

      <RevealStagger className="mt-8 grid gap-4">
        {releases.map((release) => (
          <motion.article
            key={release.version}
            variants={revealItem}
            className="panel grid gap-4 p-5 sm:grid-cols-[150px_minmax(0,1fr)] sm:p-6"
          >
            <div className="flex items-start justify-between gap-3 sm:flex-col sm:justify-start">
              <div>
                <p className="manga-title text-2xl">{release.version}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-ink-soft">
                  {release.label}
                </p>
              </div>
              <span
                className={
                  release.label === 'Current'
                    ? 'rounded-full border-2 border-line bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent-ink'
                    : 'rounded-full border-2 border-line bg-paper-2 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink-soft'
                }
              >
                {release.title}
              </span>
            </div>

            <div>
              <p className="max-w-2xl text-sm leading-snug text-ink-soft">{release.text}</p>
              <ul className="mt-3 grid gap-2">
                {release.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-snug">
                    <span
                      aria-hidden="true"
                      className={
                        release.label === 'Current'
                          ? 'mt-1.5 size-2 shrink-0 rotate-45 border border-line bg-accent'
                          : 'mt-1.5 size-2 shrink-0 rotate-45 border border-line bg-paper-2'
                      }
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </RevealStagger>

      <Reveal>
      <section className="mt-10 grid gap-3 sm:grid-cols-3">
        {[
          ['Now', 'Fifteen components, CLI, themes and docs.'],
          ['Next', 'More motion signatures, RTL and a block gallery.'],
          ['Later', 'More compositions, recipes and integrations.'],
        ].map(([title, text]) => (
          <div key={title} className="panel p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink-soft">{title}</p>
            <p className="mt-1 text-sm font-semibold leading-snug">{text}</p>
          </div>
        ))}
      </section>
      </Reveal>
    </div>
  )
}
