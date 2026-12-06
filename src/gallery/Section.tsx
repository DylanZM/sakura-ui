import type { ReactNode } from 'react'
import { AnimeCodeBlock } from '@/components/codeblock'

export interface SectionProps {
  id: string
  index: string
  title: string
  jp: string
  tag: string
  description: string
  code: string
  children: ReactNode
}

export function Section({ id, index, title, jp, tag, description, code, children }: SectionProps) {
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

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="panel relative overflow-hidden p-6 sm:p-8">
          <div aria-hidden="true" className="halftone pointer-events-none absolute inset-0 opacity-35" />
          <div className="relative">{children}</div>
        </div>
        <AnimeCodeBlock code={code} label="usage.tsx" />
      </div>
    </section>
  )
}
