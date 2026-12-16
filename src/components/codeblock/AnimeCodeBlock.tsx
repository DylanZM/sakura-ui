import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { motion } from 'motion/react'
import { SquareTerminal } from 'lucide-react'
import { AnimeTabs } from '../tabs/AnimeTabs'
import { AnimeTabsList } from '../tabs/AnimeTabsList'
import { AnimeTabsTrigger } from '../tabs/AnimeTabsTrigger'
import { cn } from '@/lib/cn'
import { useFx } from '@/lib/fx'
import { useReducedMotion } from '@/lib/reduced-motion'

export type PackageManagerName = 'npm' | 'pnpm' | 'yarn' | 'bun'

export interface PackageManagerOption {
  name: PackageManagerName
  command: string
}

export type AnimeCodeBlockLanguage =
  | 'tsx'
  | 'ts'
  | 'js'
  | 'jsx'
  | 'html'
  | 'css'
  | 'json'
  | 'bash'
  | 'text'

export interface AnimeCodeBlockProps {
  code: string
  /** File name shown in the bar, e.g. `usage.tsx`. */
  label?: string
  language?: AnimeCodeBlockLanguage
  /** Show the language badge next to the label. */
  showLanguage?: boolean
  /** Add a line-number column. */
  showLineNumbers?: boolean
  /** Wrap long lines instead of scrolling horizontally. Defaults to false. */
  wrap?: boolean
  /** Package manager tabs with install commands. */
  packageManagers?: PackageManagerOption[]
  className?: string
  'aria-label'?: string
}

type TokenKind =
  | 'keyword'
  | 'string'
  | 'comment'
  | 'number'
  | 'tag'
  | 'attr'
  | 'plain'

interface Token {
  kind: TokenKind
  text: string
}

const tokenColor: Record<TokenKind, string> = {
  keyword: 'text-[#ff8ab5]',
  string: 'text-[#f6c85f]',
  comment: 'text-white/35 italic',
  number: 'text-[#c9c4f2]',
  tag: 'text-[#ff7b84]',
  attr: 'text-[#ffb3c8]',
  plain: 'text-[#f7f2e8]/85',
}

const keywordPattern =
  /\b(?:import|from|export|default|const|let|var|function|return|if|else|for|of|in|new|class|extends|async|await|true|false|null|undefined|type|interface|as|useState|useEffect)\b/

function tokenizeLine(
  line: string,
  state: { inBlockComment: boolean },
): Token[] {
  const tokens: Token[] = []
  let index = 0

  const push = (kind: TokenKind, text: string) => {
    if (text) tokens.push({ kind, text })
  }

  while (index < line.length) {
    if (state.inBlockComment) {
      const end = line.indexOf('*/', index)
      const stop = end === -1 ? line.length : end + 2
      push('comment', line.slice(index, stop))
      state.inBlockComment = end === -1
      index = stop
      continue
    }

    const rest = line.slice(index)

    if (rest.startsWith('//') || rest.startsWith('#') || rest.startsWith('/*')) {
      if (rest.startsWith('/*')) {
        const end = line.indexOf('*/', index)
        const stop = end === -1 ? line.length : end + 2
        state.inBlockComment = end === -1
        push('comment', line.slice(index, stop))
        index = stop
        continue
      }
      push('comment', line.slice(index))
      break
    }

    if (rest.startsWith('"') || rest.startsWith("'") || rest.startsWith('`')) {
      const quote = rest[0]
      let cursor = 1
      while (cursor < rest.length) {
        if (rest[cursor] === '\\') {
          cursor += 2
          continue
        }
        if (rest[cursor] === quote) {
          cursor += 1
          break
        }
        cursor += 1
      }
      push('string', rest.slice(0, cursor))
      index += cursor
      continue
    }

    const attr = /^\/?[A-Za-z][\w-]*(?=\s*=|\/>)/.exec(rest)
    if (attr) {
      push('attr', attr[0])
      index += attr[0].length
      continue
    }

    const tag = /^<\/?[A-Za-z][\w-]*/.exec(rest)
    if (tag) {
      push('tag', tag[0])
      index += tag[0].length
      continue
    }

    const number = /^(?:\b0x[\da-fA-F]+|\d+(?:\.\d+)?)/.exec(rest)
    if (number) {
      push('number', number[0])
      index += number[0].length
      continue
    }

    const bracket = /^[{}()[\];,.<>=!+\-*/%&|?:.]/.exec(rest)
    if (bracket) {
      push('plain', bracket[0])
      index += bracket[0].length
      continue
    }

    const plain = /^\s+|\S+/.exec(rest)
    if (plain) {
      const text = plain[0]
      if (keywordPattern.test(text) && !/^\d/.test(text)) push('keyword', text)
      else push('plain', text)
      index += text.length
      continue
    }

    push('plain', rest[0])
    index += 1
  }

  const merged: Token[] = []
  for (const token of tokens) {
    const last = merged[merged.length - 1]
    if (last && last.kind === token.kind) last.text += token.text
    else merged.push({ ...token })
  }

  return merged
}

function tokenize(code: string, language: AnimeCodeBlockLanguage): Token[][] {
  if (language === 'text') {
    return code.split('\n').map((line) => [{ kind: 'plain' as const, text: line }])
  }

  const state = { inBlockComment: false }
  const tokens: Token[][] = []
  for (const line of code.split('\n')) {
    tokens.push(tokenizeLine(line, state))
  }
  return tokens
}

export function AnimeCodeBlock({
  code,
  label,
  language = 'tsx',
  showLanguage = true,
  showLineNumbers = true,
  wrap = false,
  packageManagers,
  className,
  'aria-label': ariaLabel,
}: AnimeCodeBlockProps) {
  const [copied, setCopied] = useState(false)
  const [selectedPm, setSelectedPm] = useState<PackageManagerName | undefined>(
    packageManagers?.[0]?.name,
  )
  const copyTimer = useRef<number | undefined>(undefined)
  const reduced = useReducedMotion()
  const fx = useFx()

  const activePm =
    packageManagers && packageManagers.length > 0
      ? packageManagers.some((pm) => pm.name === selectedPm)
        ? selectedPm
        : packageManagers[0].name
      : selectedPm

  const activeCommand =
    packageManagers && packageManagers.length > 0
      ? (packageManagers.find((pm) => pm.name === activePm)?.command ??
        packageManagers[0].command)
      : code

  useEffect(() => () => window.clearTimeout(copyTimer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(activeCommand)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = activeCommand
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopied(true)
    window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopied(false), 1800)
  }

  const lines = activeCommand.split('\n').length
  const highlighted = tokenize(activeCommand, language)

  return (
    <div
      className={cn(
        'w-full min-w-0 overflow-hidden rounded-2xl border-2 border-line bg-code text-code-ink shadow-manga',
        className,
      )}
      aria-label={ariaLabel ?? (label ? `${label}, ${lines} lines of code` : `${lines} lines of code`)}
    >
      <div className="flex min-w-0 flex-wrap items-center gap-2.5 border-b border-white/10 bg-white/[0.045] px-3.5 py-2.5">
        {packageManagers || language === 'bash' ? (
          <SquareTerminal className="size-5 shrink-0 text-white/35" />
        ) : (
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="size-3.5 shrink-0 text-white/35"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.9}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
            <path d="M14 3v5h5" />
          </svg>
        )}

        <span aria-hidden="true" className="mx-0.5 h-4 w-px bg-white/10" />

        {label ? (
          <span className="truncate font-mono text-[11px] font-semibold tracking-wide text-white/70">
            {label}
          </span>
        ) : null}

        {showLanguage ? (
          <span className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-white/45">
            {language}
          </span>
        ) : null}

        {packageManagers && packageManagers.length > 0 ? (
          <div
            className="order-last w-full min-w-0 sm:order-none sm:w-auto"
            style={
              {
                '--ink': '#ffffff',
                '--ink-soft': 'rgba(255, 255, 255, 0.64)',
                '--line': 'rgba(255, 255, 255, 0.24)',
              } as CSSProperties
            }
          >
            <AnimeTabs
              value={activePm}
              onValueChange={(v) => setSelectedPm(v as PackageManagerName)}
              defaultValue={packageManagers[0].name}
              effects
              className="dark w-auto"
            >
              <AnimeTabsList
                label="Package manager"
                className="gap-0.5 rounded-lg border-white/10 bg-white/[0.04] p-0.5 shadow-none"
              >
                {packageManagers.map((pm) => (
                  <AnimeTabsTrigger
                    key={pm.name}
                    value={pm.name}
                    className="rounded-md px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider [&>span]:px-1.5 sm:[&>span]:px-2"
                  >
                    {pm.name}
                  </AnimeTabsTrigger>
                ))}
              </AnimeTabsList>
            </AnimeTabs>
          </div>
        ) : null}

        <button
          type="button"
          onClick={(event) => {
            void copy()
            if (reduced) return
            fx.spawnFrom(event.currentTarget, { kind: 'chips', count: 4, power: 0.45, tone: 'sakura' })
            fx.spawnFrom(event.currentTarget, {
              kind: 'sfx',
              text: 'ポチッ',
              tone: 'sakura',
              offsetX: 14,
              offsetY: -16,
              scale: 0.46,
            })
          }}
          aria-label={copied ? 'Code copied to clipboard' : 'Copy code'}
          title={copied ? 'Copied' : 'Copy'}
          className="ml-auto inline-flex size-7 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] text-white/55 transition-all hover:border-white/25 hover:bg-white/[0.08] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sakura"
        >
          {copied ? (
            <motion.svg
              key="check"
              viewBox="0 0 24 24"
              aria-hidden="true"
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 520, damping: 18 }}
              className="size-3.5 text-sakura"
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 12.5l5 5L20 6.5" />
            </motion.svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="size-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="8.5" y="8.5" width="10" height="11.5" rx="2" />
              <path d="M15.5 8.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.5a2 2 0 0 0 2 2h2.5" />
            </svg>
          )}
          <span aria-live="polite" className="sr-only">
            {copied ? 'Copied' : 'Copy'}
          </span>
        </button>
      </div>

      <div className="flex max-h-[28rem] w-full min-w-0 overflow-auto bg-code">
        {showLineNumbers ? (
          <div
            aria-hidden="true"
            className="sticky left-0 shrink-0 select-none border-r border-white/10 bg-code py-4 pl-3 pr-3 font-mono text-[12px] leading-[1.7] text-white/25 tabular-nums"
          >
            {Array.from({ length: lines }, (_, index) => (
              <div key={index}>{index + 1}</div>
            ))}
          </div>
        ) : null}
        <pre
          tabIndex={0}
          className={cn(
            'min-w-0 flex-1 overflow-visible py-4 font-mono text-[12.5px] leading-[1.7] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sakura',
            wrap ? 'whitespace-pre-wrap break-words' : 'whitespace-pre',
          )}
        >
          <code
            className={cn(
              'block text-[#f7f2e8]/85',
              wrap ? 'w-full' : 'w-max min-w-full',
            )}
          >
            {highlighted.map((lineTokens, lineIndex) => (
              <span
                key={lineIndex}
                className="block px-4 transition-colors hover:bg-white/[0.035]"
              >
                {lineTokens.length
                  ? lineTokens.map((token, tokenIndex) =>
                      token.kind === 'plain' ? (
                        token.text
                      ) : (
                        <span key={tokenIndex} className={tokenColor[token.kind]}>
                          {token.text}
                        </span>
                      ),
                    )
                  : '\u00A0'}
              </span>
            ))}
          </code>
        </pre>
      </div>
    </div>
  )
}