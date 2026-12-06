# Sakura UI

Manga-flavored UI components with springs, ink and Japanese onomatopoeia. Squash on press, canvas bursts, ink dust, カチッ and ドン.

## Install

Pick your package manager:

```bash
npm install sakura-ui
```

```bash
pnpm add sakura-ui
```

```bash
yarn add sakura-ui
```

```bash
bun add sakura-ui
```

`react` and `react-dom` (18.3+ or 19) are peer dependencies.

## Setup

Import the compiled styles once, then wrap the app with the providers:

```tsx
import {
  AnimeToastProvider,
  FxProvider,
  ReducedMotionProvider,
} from 'sakura-ui'
import 'sakura-ui/style.css'

export function Root() {
  return (
    <ReducedMotionProvider>
      <FxProvider>
        <AnimeToastProvider>
          <App />
        </AnimeToastProvider>
      </FxProvider>
    </ReducedMotionProvider>
  )
}
```

- `ReducedMotionProvider` respects `prefers-reduced-motion` and lets you override it.
- `FxProvider` mounts the canvas that draws the particles.
- `AnimeToastProvider` enables `useAnimeToast()` anywhere in the tree.

## Components

| Component | What it does |
| --- | --- |
| `AnimeButton` | Squash on press, particle burst and an onomatopoeia. Variants: `primary`, `secondary`, `ghost`, `danger`. |
| `AnimeToggle` | Spring-loaded switch with an ink splash. |
| `AnimeCheckbox` | Hand-drawn tick, crystal shards and an indeterminate state. |
| `AnimeInput` | Ink dust on every keystroke and a shake when it errors. |
| `AnimeTabs` | Spring-sliding indicator with keyboard support. |
| `AnimeToast` | Notifications with a seal, life bar and pause on hover. |

```tsx
import { AnimeButton, AnimeInput, AnimeToggle } from 'sakura-ui'

<AnimeButton onClick={save}>Confirm</AnimeButton>

<AnimeToggle label="Notifications" defaultChecked />

<AnimeInput
  label="Email"
  type="email"
  placeholder="you@example.com"
  error={error}
/>
```

Every component accepts `className` and forwards refs.

## Themes and accent colors

The default palette is paper and ink, with `--sakura` as the accent. Every control reads the accent tokens, so pink is never mandatory:

```css
:root {
  --accent: #8f8df7;
  --accent-ink: #1d1a4a;
}
```

Built-in presets are available with a `data-accent` attribute on `<html>`:

```html
<html data-accent="gold">
```

`data-accent` accepts `sakura`, `beni`, `indigo`, `lavender` or `gold`. Add `data-theme="ink"` on `<html>` for the dark palette.

## Development

```bash
npm install
npm run dev        # gallery
npm run typecheck
npm run lint
npm run build:lib  # dist/ for publishing
```

## License

MIT
