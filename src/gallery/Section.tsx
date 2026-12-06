import { useEffect, useState, type ReactNode } from 'react'
import { AnimeCodeBlock } from '@/components/codeblock'
import { AnimeTabs } from '@/components/tabs'
import { getCachedSource, loadSource } from './sources'

export interface SectionProps {
  id: string
  index: string
  title: string
  jp: string
  tag: string
  description: string
  code: string
  importCode: string
  sourceFile: string
  sourceFiles: string[]
  children: ReactNode
}

function ManualSource({ files, label }: { files: string[]; label: string }) {
  const [code, setCode] = useState(() => getCachedSource(files))

  useEffect(() => {
    if (code) return

    let active = true

    void loadSource(files).then((next) => {
      if (active) setCode(next)
    })

    return () => {
      active = false
    }
  }, [code, files])

  if (!code) {
    return (
      <div className="flex min-h-32 items-center justify-center rounded-2xl border-2 border-line bg-paper-2/50 text-xs font-semibold text-ink-soft">
        Loading source…
      </div>
    )
  }

  return <AnimeCodeBlock code={code} label={label} language="tsx" />
}

export function Section({
  id,
  index,
  title,
  jp,
  tag,
  description,
  code,
  importCode,
  sourceFile,
  sourceFiles,
  children,
}: SectionProps) {
  useEffect(() => {
    void loadSource(sourceFiles)
  }, [sourceFiles])

  return (
    <section id={id} className="scroll-mt-28 border-t-2 border-line pt-10">
      <div className="flex items-start gap-4">
        <span className="manga-title text-outline mt-0.5 text-5xl leading-none">{index}</span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="manga-title text-2xl sm:text-3xl">{title}</h2>
            <span className="jp rounded-full border-2 border-line bg-panel px-2 py-0.5 text-[10px] font-bold tracking-[0.18em]">
              {jp}
            </span>
            <span className="rounded-full bg-ink px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-paper">
              {tag}
            </span>
          </div>
          <p className="mt-1.5 max-w-xl text-sm leading-snug text-ink-soft">{description}</p>
        </div>
      </div>

      <div className="panel relative mt-6 overflow-hidden p-6 sm:p-8">
        <div aria-hidden="true" className="halftone pointer-events-none absolute inset-0 opacity-35" />
        <div className="relative">{children}</div>
      </div>

      <div className="mt-8">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-ink-soft">
            Installation
          </p>
          <p className="text-[11px] text-ink-soft">Package or single component, plus manual copy</p>
        </div>

        <AnimeTabs defaultValue="command" effects={false} className="mt-3 gap-3">
          <AnimeTabs.List label={`${title} installation`} className="shadow-none">
            <AnimeTabs.Trigger value="command">Command</AnimeTabs.Trigger>
            <AnimeTabs.Trigger value="manual">Manual</AnimeTabs.Trigger>
          </AnimeTabs.List>

          <AnimeTabs.Content
            value="command"
            animate={false}
            keepMounted
            className="flex flex-col gap-3"
          >
            <div className="grid gap-3 lg:grid-cols-2">
              <AnimeCodeBlock
                code="npm install sakura-ui"
                label="package"
                language="bash"
                showLanguage={false}
                showLineNumbers={false}
              />
              <AnimeCodeBlock
                code={`npx sakura-ui add ${id}`}
                label="single component"
                language="bash"
                showLanguage={false}
                showLineNumbers={false}
              />
            </div>
            <AnimeCodeBlock
              code={importCode}
              label="your-file.tsx"
              language="tsx"
              showLanguage={false}
              showLineNumbers={false}
            />
            <p className="text-xs leading-snug text-ink-soft">
              Installs the package, or copies this component and its helpers into{' '}
              <code className="font-mono font-bold text-ink">src/sakura-ui</code>. Import the
              stylesheet once in your app.
            </p>
          </AnimeTabs.Content>

          <AnimeTabs.Content
            value="manual"
            animate={false}
            keepMounted
            className="flex flex-col gap-3"
          >
            <div className="rounded-xl border-2 border-line bg-paper-2/50 p-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-soft">
                Manual installation
              </p>
              <ol className="mt-2 grid gap-2 text-xs leading-snug text-ink-soft sm:grid-cols-2">
                <li>
                  <span className="mr-1 font-bold text-ink">01.</span>
                  Install the package:{' '}
                  <code className="font-mono font-bold text-ink">npm install sakura-ui</code>.
                </li>
                <li>
                  <span className="mr-1 font-bold text-ink">02.</span>
                  Copy the file below and keep the internal helpers it imports.
                </li>
              </ol>
            </div>
            <ManualSource files={sourceFiles} label={sourceFile} />
          </AnimeTabs.Content>
        </AnimeTabs>
      </div>

      <div className="mt-8">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-ink-soft">Usage</p>
          <p className="text-[11px] text-ink-soft">Import and compose</p>
        </div>
        <div className="mt-3">
          <AnimeCodeBlock code={code} label="usage.tsx" />
        </div>
      </div>
    </section>
  )
}
