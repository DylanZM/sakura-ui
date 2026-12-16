import { Link } from 'react-router-dom'
import { FiGithub } from 'react-icons/fi'
import { type ComponentMeta } from './data'

interface GuideLink {
  label: string
  to: string
  current: boolean
}

interface GallerySidebarProps {
  componentQuery: string
  setComponentQuery: (value: string) => void
  sidebarItems: ComponentMeta[]
  sidebarCount: number
  guideLinks: GuideLink[]
  sideLinkClass: (isActive: boolean) => string
  active: string
}

export function GallerySidebar({
  componentQuery,
  setComponentQuery,
  sidebarItems,
  sidebarCount,
  guideLinks,
  sideLinkClass,
  active,
}: GallerySidebarProps) {
  return (
    <aside className="hidden lg:block">
      <div className="no-scrollbar sticky top-24 bottom-6 max-h-[calc(100dvh-10rem)] overflow-y-auto overscroll-contain py-6 pr-2">
        <div className="px-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-ink-soft">
            Documentation
          </p>
          <p className="manga-title mt-1 text-xl leading-none">Components</p>
        </div>

        <div className="relative mt-4">
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-ink-soft"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinecap="round"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="search"
            value={componentQuery}
            onChange={(event) => setComponentQuery(event.target.value)}
            placeholder="Search components"
            aria-label="Search components"
            className="w-full rounded-lg border-2 border-line bg-panel py-1.5 pl-8 pr-2 text-xs font-semibold text-ink shadow-manga-sm outline-none transition-colors placeholder:text-ink-soft/70 focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sakura"
          />
        </div>

        <nav aria-label="Documentation" className="mt-5 flex flex-col gap-5">
          <div>
            <p className="mb-1.5 px-2 text-[10px] font-bold uppercase tracking-[0.24em] text-ink-soft">
              Get started
            </p>
            <ul className="flex flex-col gap-0.5">
              {guideLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={sideLinkClass(link.current)}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-1.5 px-2 text-[10px] font-bold uppercase tracking-[0.24em] text-ink-soft">
              Components
            </p>

            <ul className="flex flex-col gap-0.5">
              {sidebarItems.map((component) => (
                <li key={component.id}>
                  <Link
                    to={`/components/${component.id}`}
                    className={sideLinkClass(active === component.id)}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="text-[10px] font-bold opacity-50">{component.index}</span>
                      <span className="truncate">{component.name}</span>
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
                  </Link>
                </li>
              ))}
            </ul>

            {sidebarCount === 0 ? (
              <p className="px-2 py-3 text-xs leading-snug text-ink-soft">
                No components match “{componentQuery}”.
              </p>
            ) : null}
          </div>
        </nav>

        <div className="mt-8 rounded-xl border-2 border-line bg-panel p-3 shadow-manga-sm">
          <p className="manga-title text-base">Open code</p>
          <p className="mt-1 text-[11px] leading-snug text-ink-soft">
            Copy the source, then edit it like your own.
          </p>
          <a
            href="https://github.com/DylanZM/sakura-ui"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-accent hover:underline"
          >
            <FiGithub className="size-3.5" />
            View on GitHub ↗
          </a>
        </div>
      </div>
    </aside>
  )
}
