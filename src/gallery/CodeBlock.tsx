import { useState } from 'react'
import { cn } from '@/lib/cn'

export interface CodeBlockProps {
  code: string
  label?: string
  className?: string
}

export function CodeBlock({ code, label = 'tsx', className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1400)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div
      className={cn(
        'relative flex flex-col overflow-hidden rounded-2xl border-2 border-line bg-[#1b1a22] text-[#f7f2e8] shadow-manga',
        className,
      )}
    >
      <div className="flex items-center justify-between border-b-2 border-white/10 px-4 py-2">
        <span className="jp text-[11px] font-bold tracking-[0.2em] text-[#f7f2e8]/55">{label}</span>
        <button
          type="button"
          onClick={copy}
          className="rounded-md border-2 border-white/20 px-2 py-0.5 text-[11px] font-bold text-[#f7f2e8]/80 transition-colors hover:border-sakura hover:text-sakura focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sakura"
        >
          {copied ? '¡Copiado!' : 'Copiar'}
        </button>
      </div>
      <pre className="flex-1 overflow-x-auto p-4 text-[12.5px] leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  )
}
