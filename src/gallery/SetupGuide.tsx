import { AnimeCodeBlock } from '@/components/codeblock'
import { Reveal } from './Reveal'
import { requirementsCode, installCode } from './data'

export function SetupGuide() {
  return (
    <section id="get-started" className="scroll-mt-28 border-t-2 border-line pt-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-ink-soft">Guide</p>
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
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-soft">{title}</p>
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
                  <span key="install">Install Tailwind v4 with the command on the right.</span>,
                  <span key="vite">
                    Add <code className="font-mono font-bold text-ink">tailwindcss()</code> to{' '}
                    <code className="font-mono font-bold text-ink">vite.config.ts</code>.
                  </span>,
                  <span key="css">
                    Import Tailwind in your CSS entry with{' '}
                    <code className="font-mono font-bold text-ink">@import 'tailwindcss';</code>
                  </span>,
                  <span key="cli">
                    Run <code className="font-mono font-bold text-ink">npx @dylanzm/sakura-ui init</code>{' '}
                    once, then add components.
                  </span>,
                ].map((step, index) => (
                  <li key={index} className="flex gap-2.5 text-xs leading-snug text-ink-soft">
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
                ['01', 'Wrap your app', 'ReducedMotionProvider respects the system preference.'],
                ['02', 'Mount the canvas', 'FxProvider adds a canvas layer for particles.'],
                ['03', 'Fire toasts', 'AnimeToastProvider enables useAnimeToast anywhere.'],
              ].map(([number, title, text]) => (
                <li key={number} className="flex gap-4">
                  <span className="manga-title text-outline text-3xl leading-none">{number}</span>
                  <span>
                    <span className="block text-sm font-bold">{title}</span>
                    <span className="mt-0.5 block text-xs leading-snug text-ink-soft">{text}</span>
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
  )
}
