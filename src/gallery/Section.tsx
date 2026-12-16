import { useEffect, useState, type ReactNode } from 'react'
import { AnimeCodeBlock } from '@/components/codeblock'
import { AnimeTabs } from '@/components/tabs'
import { getCachedSource, loadSource } from './sources'
import { Reveal } from './Reveal'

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
  isNew?: boolean
  isUpdated?: boolean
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
  description,
  code,
  importCode,
  sourceFile,
  sourceFiles,
  isNew,
  isUpdated,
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
            {isNew ? (
              <span className="inline-flex items-center rounded-full border-2 border-line bg-accent px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.14em] text-accent-ink shadow-manga-sm">
                New
              </span>
            ) : null}
            {isUpdated ? (
              <span className="inline-flex items-center rounded-full border-2 border-line bg-gold px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.14em] text-[#16151a] shadow-manga-sm">
                Updated
              </span>
            ) : null}
            <span className="jp text-[10px] font-bold tracking-[0.18em] text-ink-soft">
              {jp}
            </span>
          </div>
          <p className="mt-1.5 max-w-xl text-sm leading-snug text-ink-soft">{description}</p>
        </div>
      </div>

      <Reveal>
        <div className="panel relative mt-6 overflow-hidden p-6 sm:p-8">
          <div aria-hidden="true" className="halftone pointer-events-none absolute inset-0 opacity-35" />
          <div className="relative">{children}</div>
        </div>
      </Reveal>

      <Reveal>
      <div className="mt-8">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-ink-soft">
            Installation
          </p>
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
            <AnimeCodeBlock
              code={`npx @dylanzm/sakura-ui add ${id}`}
              language="bash"
              showLanguage={false}
              showLineNumbers={false}
              packageManagers={[
                { name: 'npm', command: `npx @dylanzm/sakura-ui add ${id}` },
                { name: 'pnpm', command: `pnpm dlx @dylanzm/sakura-ui add ${id}` },
                { name: 'yarn', command: `yarn dlx @dylanzm/sakura-ui add ${id}` },
                { name: 'bun', command: `bunx @dylanzm/sakura-ui add ${id}` },
              ]}
            />
            <AnimeCodeBlock
              code={importCode}
              label="your-file.tsx"
              language="tsx"
              showLanguage={false}
              showLineNumbers={false}
            />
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
                  Copy the file below and keep the internal helpers it imports.
                </li>
              </ol>
            </div>
            <ManualSource files={sourceFiles} label={sourceFile} />
          </AnimeTabs.Content>
        </AnimeTabs>
      </div>
      </Reveal>

      <Reveal>
      <div className="mt-8">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-ink-soft">Usage</p>
        </div>
        <div className="mt-3">
          <AnimeCodeBlock code={code} label="usage.tsx" />
        </div>
      </div>
      </Reveal>
    </section>
  )
}
