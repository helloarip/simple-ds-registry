# Simple DS registry

Simple Design System as a [shadcn](https://ui.shadcn.com) registry. Each component is a TSX file built on
[Base UI](https://base-ui.com) and styled with Tailwind CSS v4 classes that read Simple DS tokens
(Google Antigravity IDE greys, the `#245DB2` accent, pill controls, Geist). The CLI copies the source into
your project, so you own it.

Docs and live previews: https://claude.ai/artifact/EVehacJJ2HRQL1ysQc1tvu

## Install

1. A React project with Tailwind CSS v4 and shadcn set up (`npx shadcn@latest init`).
2. Add the registry to `components.json`:

   ```json
   {
     "registries": {
       "@simple": "https://raw.githubusercontent.com/helloarip/simple-ds-registry/main/public/r/{name}.json"
     }
   }
   ```

3. Add the theme (tokens for light, dark and the square shape):

   ```bash
   npx shadcn@latest add @simple/theme
   ```

4. Load Geist and Geist Mono (Google Fonts link or `next/font`).
5. Add components:

   ```bash
   npx shadcn@latest add @simple/button @simple/field @simple/input
   ```

Without the namespace, use the full URL:
`npx shadcn@latest add https://raw.githubusercontent.com/helloarip/simple-ds-registry/main/public/r/button.json`

## Items

| Item | What it is |
| --- | --- |
| `theme` | Tokens as CSS variables: `:root` (light), `.dark` and `[data-theme="dark"]`, `[data-shape="square"]` |
| `utils` | `cn()` (clsx + tailwind-merge) |
| `button` | Primary, secondary, ghost, link; 32/40px; `loading`, `iconLeft`, `iconRight` |
| `icon-button` | Square icon-only button with a required `label` |
| `spinner` | 1.25px ring, 800ms per turn |
| `field` | `Field`, `FieldLabel`, `FieldDescription`, `FieldError` |
| `input` | 32/40/48px input with optional `icon` and `suffix` |
| `textarea` | 72px minimum, resizes vertically |
| `checkbox` | 16px, checked and indeterminate |
| `radio-group` | `RadioGroup`, `RadioGroupItem` |
| `switch` | 36×20 or 28×16 |
| `select` | `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem` |
| `tabs` | Segmented or line, with a sliding indicator |
| `tooltip` | `TooltipProvider`, `Tooltip`, `TooltipTrigger`, `TooltipContent` |

Theme switching: add `class="dark"` or `data-theme="dark"` to `<html>`. Corners: `data-shape="square"` on any wrapper.

## Develop

```bash
npm install
npm run build   # regenerates registry.json from registry/simple/tokens.css, then writes public/r/*.json
```

Icons are [Tabler](https://tabler.io/icons) (`@tabler/icons-react`); pass `stroke={1.25 * 24 / size}` for the 1.25px line the system uses.
