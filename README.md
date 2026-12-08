# Sakura UI

Manga-flavored React components with springs, ink and Japanese onomatopoeia. Squash on press, canvas bursts, ink dust, カチッ and ドン.

## Install with npx

Sakura copies its source into your project, the way shadcn does. Configure the project once, then add the components you need:

```bash
npx @dylanzm/sakura-ui init
npx @dylanzm/sakura-ui add button
npx @dylanzm/sakura-ui add button toggle checkbox
npx @dylanzm/sakura-ui list
```

`init` writes a `components.json` and wires your Tailwind entry. `add` copies the component plus the shared providers, hooks and styles into `src/sakura-ui`, rewrites imports to relative paths, detects your package manager and installs the missing dependencies (`motion`, Radix, icons).

## Setup

Import the styles once and wrap your app with the providers. These paths are for the copied source; if you installed the npm package instead, import from `@dylanzm/sakura-ui` and `@dylanzm/sakura-ui/style.css`.

```tsx
import {
  AnimeToastProvider,
  FxProvider,
  ReducedMotionProvider,
  ThemeProvider,
} from './sakura-ui'
import './sakura-ui/index.css'

export function Root() {
  return (
    <ThemeProvider>
      <ReducedMotionProvider>
        <FxProvider>
          <AnimeToastProvider>
            <App />
          </AnimeToastProvider>
        </FxProvider>
      </ReducedMotionProvider>
    </ThemeProvider>
  )
}
```

- `ThemeProvider` applies the accent and theme (light/dark) to the document and persists the choice.
- `ReducedMotionProvider` respects `prefers-reduced-motion`.
- `FxProvider` mounts the canvas that draws the particles.
- `AnimeToastProvider` enables `useAnimeToast()` anywhere in the tree.

### Optional: install the package

The compiled package is still published if you prefer a dependency over copied source:

```bash
npm install @dylanzm/sakura-ui
```

```tsx
import { AnimeButton } from '@dylanzm/sakura-ui'
import '@dylanzm/sakura-ui/style.css'
```

`react` and `react-dom` (18.3+ or 19) are peer dependencies. Both modes ship the same components; the `npx` path is the supported one, and the package exists so you can add Sakura as a normal dependency when that fits your project.

## Components

| Component | What it does |
| --- | --- |
| `AnimeAccordion` | Collapsible panels with a spring-loaded chevron. |
| `AnimeAvatar` | Portrait with a spring entrance and status dot. |
| `AnimeButton` | Squash on press, particle burst and an onomatopoeia. Variants: `primary`, `secondary`, `ghost`, `danger`. |
| `AnimeToggle` | Spring-loaded switch with an ink splash. |
| `AnimeCheckbox` | Hand-drawn tick, crystal shards and an indeterminate state. |
| `AnimeInput` | Ink dust on every keystroke and a shake when it errors. |
| `AnimeCard` | Manga panel surface with a hover lift and accent stamp. |
| `AnimeTabs` | Spring-sliding indicator with keyboard support. Pass `effects={false}` for quiet tabs. |
| `AnimeToast` | Notifications with a seal, life bar and pause on hover. |
| `AnimeDialog` | Modal panel with an ink overlay, focus trap and animated close. |
| `AnimeSheet` | Side or bottom panel for tasks that keep the page in view. |
| `AnimeSelect` | Keyboard-friendly select with a compact popper panel. |
| `AnimeRadioGroup` | Card-like radio choices with a spring-loaded dot. |
| `AnimeTooltip` | Small ink hint for hover, focus and touch. |
| `AnimePopover` | Floating panel for contextual actions and short forms. |
| `AnimeSlider` | Spring thumb with ink speed lines and a シューッ on release. |
| `AnimeProgress` | Hatched bar or ring that carves forward with chips and a ゴリゴリ. |
| `AnimeCodeBlock` | Terminal-styled code panel with a copy button and a カチッ. |

```tsx
import { AnimeButton, AnimeInput, AnimeToggle } from './sakura-ui'

<AnimeButton onClick={save}>Confirm</AnimeButton>

<AnimeToggle label="Notifications" defaultChecked />

<AnimeInput label="Email" type="email" placeholder="you@example.com" error={error} />
```

Every component accepts `className` and forwards refs.

## Theming

The default palette is paper and ink with `--sakura` as the accent. Every control reads the accent tokens, so pink is never mandatory. Override the CSS variables or use a preset:

```css
:root {
  --accent: #8f8df7;
  --accent-ink: #1d1a4a;
}
```

Built-in presets: `sakura`, `beni`, `indigo`, `lavender`, `gold`. Switch them with `ThemeProvider`:

```tsx
<ThemeProvider defaultAccent="gold" defaultTheme="ink">
  <App />
</ThemeProvider>
```

## How the CLI works

`init` writes a `components.json` like shadcn's, detecting your aliases from `tsconfig.json`/`jsconfig.json`, your Tailwind CSS entry and your package manager:

```json
{
  "style": "sakura",
  "tailwind": { "css": "src/index.css", "cssVariables": true },
  "aliases": {
    "components": "@/components",
    "ui": "@/sakura-ui",
    "lib": "@/sakura-ui/lib",
    "utils": "@/sakura-ui/lib/cn"
  }
}
```

`add` reads `aliases.ui` to know where to install, so with `~/*` mapped to `app/*` it writes to `app/sakura-ui`. Without `components.json` it falls back to `src/sakura-ui`; `--dir` always wins. Existing files are skipped unless you pass `--force`.

```bash
npx @dylanzm/sakura-ui add button --dir src/components/sakura-ui
npx @dylanzm/sakura-ui add button --no-install
```

The CLI reads a `registry.json` that ships with the package. Each entry declares its files, its npm dependencies, its `registryDependencies` (every component pulls in `shared`: the providers, hooks, tokens and base styles) and optional `cssVars`. From that it will:

- Copy the component files plus the shared helpers into the target directory and rewrite `@/lib` and `@/components` imports to relative paths.
- Detect your package manager (`package-lock.json` → npm, `pnpm-lock.yaml`, `yarn.lock`, `bun.lockb`) and install the missing dependencies, pinned to the versions the library was tested with (`motion@^12`, `lucide-react@^1.88`, …). Use `--no-install` to skip this and get the command instead.
- Find your Tailwind entry CSS and add the imports for you:

```css
@import 'tailwindcss';
@import './sakura-ui/index.css';
@source './sakura-ui';
```

If it cannot find a Tailwind entry, it prints the two lines to add. Copied components use Tailwind utility classes, so the project still needs Tailwind installed; without it they render unstyled.

The CLI also creates `index.css` inside the target directory, so you can import it yourself:

```css
@import './sakura-ui/index.css';
```

No manual dependency list is needed. For reference, the registry installs what each component imports: `motion`, `clsx`, `tailwind-merge`, `lucide`, `lucide-react`, `morphicons` and the Radix packages used by the composition components.

### Theme variables in the registry

Registry items may declare `cssVars` exactly like shadcn. The CLI merges them into your Tailwind entry:

```json
{
  "cssVars": {
    "theme": { "brand": "#ff4d8d" },
    "light": { "brand-soft": "#ffd7e6" },
    "dark": { "brand": "#f7f2e8" }
  }
}
```

`theme` and `light` go into `:root`; `dark` goes into `[data-theme='ink']`, which is the selector Sakura's `ThemeProvider` uses for dark mode. Existing declarations are never overwritten. Sakura's own tokens (`tokens.css`) stay in CSS because they rely on `@theme inline` and `[data-accent]` selectors that `cssVars` cannot express.

## Figma kit

The `figma/` folder ships a Tokens Studio file, a component manifest and import notes. Token names mirror the CSS variables in `src/styles/tokens.css`, so design handoff can use the same names as the code.

## Development

```bash
npm install
npm run dev          # gallery
npm run typecheck
npm run lint
npm run build        # gallery build
npm run build:lib    # dist/ for publishing
npm run cli -- list  # run the local CLI
```

## License

MIT
