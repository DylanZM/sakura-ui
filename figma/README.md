# Sakura UI · Figma kit

This folder keeps the design side of Sakura UI close to the code. Token names match the CSS variables in `src/styles/tokens.css`, and the component manifest matches the exported React components.

## Files

- `sakura-ui.tokens.json` — Tokens Studio / design-token source.
- `components.json` — component names, variants and the token each one leans on.
- `README.md` — import notes and the naming contract.

## Import tokens

1. Open the Tokens Studio plugin in Figma.
2. Choose **Import** and load `sakura-ui.tokens.json`.
3. Enable the `core` set, one `theme` set (`light` or `ink`) and one `accent` set (`sakura`, `beni`, `indigo`, `lavender` or `gold`).
4. Publish the tokens as Figma variables, or apply them with the plugin.

The set structure is intentionally small:

| Set | Use |
| --- | --- |
| `core` | Raw palette, type families, radius and z-index values. |
| `theme/light` | Paper theme aliases. |
| `theme/ink` | Ink theme aliases. |
| `accent/*` | Accent and accent-ink pairs. |

## Naming contract

Use the same names in Figma and CSS. Do not rename `accent-ink`, `ink-soft`, `paper-2` or `accent-soft`; they are part of the component API.

| Code token | Figma variable |
| --- | --- |
| `--paper` | `paper` |
| `--paper-2` | `paper-2` |
| `--panel` | `panel` |
| `--ink` | `ink` |
| `--ink-soft` | `ink-soft` |
| `--line` | `line` |
| `--accent` | `accent` |
| `--accent-ink` | `accent-ink` |
| `--accent-soft` | `accent-soft` |
| `--sakura` | `sakura` |
| `--beni` | `beni` |
| `--indigo` | `indigo` |
| `--lavender` | `lavender` |
| `--gold` | `gold` |
| `--overlay` | `overlay` |
| `--code` | `code` |
| `--code-ink` | `code-ink` |

## Component kit

Build one Figma component per entry in `components.json`, using these shared rules:

- Panels use `panel`, `line`, `radius.panel` and a hard offset shadow (2/4/6px).
- Controls use `accent`, `accent-ink` and `accent-soft`.
- Overlays use `overlay` and the z-order tokens.
- Tooltip uses `code` and `code-ink`.
- Type uses `heading` (Dela Gothic One), `ui` (Inter), `mono` (JetBrains Mono) and `jp` (Noto Sans JP).

Suggested page structure:

- `00 Foundations` — color, type, radius, shadow and z-order.
- `01 Controls` — Button, Toggle, Checkbox, Input, Select, Radio group.
- `02 Navigation` — Tabs.
- `03 Feedback` — Toast, Tooltip.
- `04 Overlays` — Dialog, Sheet, Popover.

Keep component names prefixed with `Anime/` so the handoff maps directly to the React imports.
