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
| `theme` | Tokens as CSS variables: `:root` (light), `.dark` and `[data-theme="dark"]`, `[data-shape="square"]`, plus the shimmer and progress keyframes |
| `utils` | `cn()` (clsx + tailwind-merge) |
| `button` | A pill-shaped button: primary, secondary, ghost or link, in 32 or 40px, with an optional spinner. Built on Base UI Button |
| `icon-button` | A square, icon-only button that needs an accessible label. Built on Base UI Button |
| `spinner` | A 1.25px ring that turns once every 800ms |
| `field` | Label, description and error for any form control. Built on Base UI Field |
| `input` | A single-line text input, 32, 40 or 48px, with an optional leading icon and suffix. Built on Base UI Input |
| `textarea` | A multi-line text input that starts at 72px and resizes vertically |
| `checkbox` | A 16px checkbox with checked and indeterminate states. Built on Base UI Checkbox |
| `radio-group` | Round 20px radios with an 8px dot, in a column or a row. Built on Base UI Radio Group |
| `switch` | A 36×20 (or 28×16) on/off switch. Built on Base UI Switch |
| `select` | A field that opens a list to pick one value. Built on Base UI Select |
| `tabs` | Segmented or underline tabs with a sliding indicator. Built on Base UI Tabs |
| `tooltip` | A short dark label for icon buttons and truncated text. Built on Base UI Tooltip |
| `link` | An underlined text link, with an external variant that opens a new tab |
| `badge` | A count or dot, alone or pinned to the corner of an icon button or avatar |
| `status-pill` | A 24px status label: icon plus word in the tone colours, or plain |
| `divider` | A 1px line, horizontal or vertical, with an optional centred label. Built on Base UI Separator |
| `skeleton` | Grey placeholders with a soft shimmer while content loads |
| `card` | A white surface with title, action, footer and an optional note tray |
| `empty-state` | An icon circle, title, description and actions for a list with nothing in it yet |
| `banner` | An inline callout in four tones, subtle or tinted, that can be dismissed |
| `breadcrumbs` | Where the page sits, with a collapsed middle for long paths |
| `pagination` | Compact "Showing 1–10 of 32" with arrows, or numbered pages |
| `avatar` | Photo, initials or person icon in 24–48px, with a status dot and a group. Built on Base UI Avatar |
| `floating-action-button` | The one main action, floating in a corner; extends to show its label |
| `progress-bar` | A determinate or indeterminate bar with label, value and hint. Built on Base UI Progress |
| `popover` | A small floating card anchored to a trigger. Built on Base UI Popover |
| `menu` | A list of actions from a trigger, with icons, shortcuts and a danger tone. Built on Base UI Menu |
| `modal` | A centred dialog with title, description and footer buttons. Built on Base UI Dialog |
| `drawer` | A panel that slides in from the right, left or bottom. Built on Base UI Dialog |
| `accordion` | Questions that open one at a time, in line or card style. Built on Base UI Accordion |
| `toast` | Stacked pill notifications with a global toast() function. Built on Base UI Toast |
| `search-bar` | A text field set up for search: icon, clear button and an optional shortcut hint |
| `chip` | A filter chip that toggles with a check, or a value chip with a remove button. Built on Base UI Toggle |
| `combobox` | A text field that filters a list as you type and picks one option. Built on Base UI Combobox |
| `slider` | One thumb or a range on a 4px track, with label, value and min/max. Built on Base UI Slider |
| `stepper` | A number with − and + buttons, prefix and suffix. Built on Base UI Number Field |
| `rating` | A row of stars to pick a score, or a read-only score with a count |
| `editable-text` | Text that turns into a field in place: Enter saves, Esc cancels |
| `file-upload` | A dashed drop zone with a row per file: size, progress, errors and remove |
| `sidebar-item` | Sidebar rows with icon, label and count, grouped under a section heading |
| `table` | Rows of data with sortable headers, selection, pinned columns and a footer |
| `time-picker` | A field that opens a list of times in 12h or 24h format. Built on the Select |
| `date-picker` | A field that opens a calendar for one date or a range. Built on the Popover |
| `color-picker` | A colour panel with presets, a saturation area, a hue bar and a hex field |

## Develop

```bash
npm install
npm run build   # regenerates registry.json from registry/simple/tokens.css, then writes public/r/*.json
```

Icons are [Tabler](https://tabler.io/icons) (`@tabler/icons-react`); pass `stroke={1.25 * 24 / size}` for the 1.25px line the system uses.
