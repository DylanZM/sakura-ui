# Sakura UI

Manga-flavored React components with springs, ink and Japanese onomatopoeia. Squash on press, canvas bursts, ink dust, カチッ and ドン.

## Install

```bash
npm install @dylanzm/sakura-ui
```

`react` and `react-dom` (18.3+ or 19) are peer dependencies.

## Setup

Import the styles once and wrap your app with the providers:

```tsx
import {
  AnimeToastProvider,
  FxProvider,
  ReducedMotionProvider,
  ThemeProvider,
} from '@dylanzm/sakura-ui'
import '@dylanzm/sakura-ui/style.css'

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
import { AnimeButton, AnimeInput, AnimeToggle } from '@dylanzm/sakura-ui'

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

## Copy one component

Prefer to own the source? The CLI copies a component and its helpers into your project:

```bash
npx @dylanzm/sakura-ui add button
npx @dylanzm/sakura-ui add button toggle checkbox
npx @dylanzm/sakura-ui add button --dir src/components/sakura-ui
```

Default target is `src/sakura-ui`. Existing files are skipped unless you pass `--force`. The command also creates `index.css`:

```css
@import './sakura-ui/index.css';
```

Copied components need these runtime dependencies:

```bash
npm install motion clsx tailwind-merge lucide lucide-react morphicons
```

The composition components also use Radix primitives:

```bash
npm install @radix-ui/react-dialog @radix-ui/react-select @radix-ui/react-radio-group @radix-ui/react-tooltip @radix-ui/react-popover
```

Copied components use Tailwind utility classes, so the project needs Tailwind and must scan the copied folder. For Tailwind v4, add a `@source` for the target directory in your global CSS:

```css
@import 'tailwindcss';
@import './sakura-ui/index.css';
@source './sakura-ui';
```

Without that, the components render unstyled.

List available components:

```bash
npx @dylanzm/sakura-ui list
```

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
