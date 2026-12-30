"use client"

import * as React from "react"
import { IconArrowDown, IconArrowUp, IconArrowsSort } from "@tabler/icons-react"

import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/ui/checkbox"

type Key = string | number
type Column<Row> = {
  key: string
  header: React.ReactNode
  align?: "left" | "center" | "right"
  width?: number | string
  /** Custom cell; default shows row[key]. */
  render?: (row: Row) => React.ReactNode
  /** Click the header to sort asc, desc, off. */
  sortable?: boolean
  sortValue?: (row: Row) => string | number
  /** Keep the column in view while the table scrolls sideways. Pinned columns come first and need a numeric width. */
  pin?: "left"
  /** false removes the 1px line on the column's left. */
  divider?: boolean
}

type TableProps<Row> = {
  columns: Column<Row>[]
  rows: Row[]
  rowKey?: keyof Row | ((row: Row) => Key)
  onRowClick?: (row: Row) => void
  /** Row height: sm 36, md 44 (default), lg 56. */
  density?: "sm" | "md" | "lg"
  defaultSort?: { key: string; dir: "asc" | "desc" }
  empty?: React.ReactNode
  footer?: React.ReactNode | ((state: { selected: Key[] }) => React.ReactNode)
  /** Adds a 40px checkbox column with select-all. Needs rowKey. */
  selectable?: boolean
  selected?: Key[]
  defaultSelected?: Key[]
  onSelectionChange?: (keys: Key[]) => void
  /** Wider than the container: the table scrolls sideways, such as 760. */
  minWidth?: number
  caption?: string
  className?: string
}

const heights = { sm: "h-9", md: "h-11", lg: "h-14" }

/** Rows of data with sortable headers, optional selection, pinned first columns and a footer slot. */
function Table<Row extends Record<string, unknown>>({
  columns, rows, rowKey, onRowClick, density = "md", defaultSort, empty = "Nothing here yet", footer, selectable = false, selected, defaultSelected = [],
  onSelectionChange, minWidth, caption, className,
}: TableProps<Row>) {
  const keyOf = (r: Row, i: number): Key => (typeof rowKey === "function" ? rowKey(r) : rowKey ? (r[rowKey] as Key) : i)
  const [sort, setSort] = React.useState(defaultSort ?? null)
  const [innerSel, setInnerSel] = React.useState<Key[]>(defaultSelected)
  const sel = selected ?? innerSel
  const [scrolled, setScrolled] = React.useState(false)
  const setSel = (k: Key[]) => { if (selected === undefined) setInnerSel(k); onSelectionChange?.(k) }
  const sorted = React.useMemo(() => {
    if (!sort) return rows
    const col = columns.find((c) => c.key === sort.key)
    if (!col) return rows
    const get = col.sortValue ?? ((r: Row) => r[col.key] as string | number)
    return [...rows].sort((a, b) => {
      const x = get(a), y = get(b)
      const c = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y))
      return sort.dir === "asc" ? c : -c
    })
  }, [rows, sort, columns])
  const allKeys = sorted.map(keyOf)
  const all = allKeys.length > 0 && allKeys.every((k) => sel.includes(k))
  const some = !all && allKeys.some((k) => sel.includes(k))
  // left offsets for pinned columns
  let left = selectable ? 40 : 0
  const pins = columns.map((c) => { if (c.pin !== "left") return undefined; const at = left; left += Number(c.width) || 0; return at })
  const lastPin = pins.reduce<number>((acc, p, i) => (p !== undefined ? i : acc), -1)
  const cycle = (k: string) =>
    setSort((s) => (!s || s.key !== k ? { key: k, dir: "asc" } : s.dir === "asc" ? { key: k, dir: "desc" } : null))
  const cell = (c: Column<Row>, i: number, head: boolean) =>
    cn(
      "px-3 align-middle whitespace-nowrap",
      i > 0 || selectable ? (c.divider === false ? "" : "border-l border-(--color-border-subtle)") : "",
      c.align === "right" && "text-right",
      c.align === "center" && "text-center",
      pins[i] !== undefined && "sticky z-[1] bg-(--color-bg-default)",
      i === lastPin && "border-r border-(--color-border-subtle)",
      i === lastPin && scrolled && "shadow-[6px_0_8px_-6px_color-mix(in_srgb,var(--black)_14%,transparent)]",
      head && "h-10 border-b border-(--color-border-default) bg-(--color-bg-default) text-xs leading-4 font-medium text-(--color-text-tertiary)"
    )
  return (
    <div data-slot="table" className={cn("min-w-0 font-sans", className)}>
      <div className="overflow-x-auto" onScroll={(e) => setScrolled(e.currentTarget.scrollLeft > 0)}>
        <table className="w-full border-separate border-spacing-0 text-sm leading-5 text-(--color-text-secondary) tabular-nums" style={{ minWidth }}>
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead>
            <tr>
              {selectable && (
                <th className="sticky left-0 z-[1] box-border h-10 w-10 border-b border-(--color-border-default) bg-(--color-bg-default) px-2.5 text-center">
                  <Checkbox aria-label="Select all rows" checked={all} indeterminate={some} onCheckedChange={() => setSel(all ? [] : allKeys)} />
                </th>
              )}
              {columns.map((c, i) => (
                <th
                  key={c.key}
                  scope="col"
                  aria-sort={sort?.key === c.key ? (sort.dir === "asc" ? "ascending" : "descending") : undefined}
                  className={cn(cell(c, i, true), "text-left")}
                  style={{ width: c.width, left: pins[i] }}
                >
                  {c.sortable || c.sortValue ? (
                    <button
                      type="button"
                      onClick={() => cycle(c.key)}
                      className="group/sort inline-flex cursor-pointer items-center gap-1 rounded-sm border-0 bg-transparent p-0 font-[inherit] text-inherit outline-none hover:text-(--color-text-primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-border-focus)"
                    >
                      {c.header}
                      <span className={cn("inline-flex transition-opacity duration-(--duration-instant)", sort?.key === c.key ? "text-(--color-text-primary) opacity-100" : "opacity-0 group-hover/sort:opacity-50")}>
                        {sort?.key === c.key ? (sort.dir === "asc" ? <IconArrowUp className="size-3.5" stroke={2} /> : <IconArrowDown className="size-3.5" stroke={2} />) : <IconArrowsSort className="size-3.5" stroke={2} />}
                      </span>
                    </button>
                  ) : (
                    c.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.length === 0 && (
              <tr>
                <td colSpan={columns.length + (selectable ? 1 : 0)} className="px-3 py-6 text-center whitespace-normal text-(--color-text-tertiary)">{empty}</td>
              </tr>
            )}
            {sorted.map((r, ri) => {
              const k = keyOf(r, ri)
              const on = sel.includes(k)
              return (
                <tr
                  key={k}
                  tabIndex={onRowClick ? 0 : undefined}
                  onClick={onRowClick ? () => onRowClick(r) : undefined}
                  onKeyDown={onRowClick ? (e) => { if (e.key === "Enter") onRowClick(r) } : undefined}
                  className={cn(
                    "group/row transition-[background-color] duration-(--duration-instant) ease-(--ease-standard) hover:bg-[color-mix(in_srgb,var(--color-text-primary)_1.5%,transparent)]",
                    onRowClick && "cursor-pointer outline-none hover:bg-[color-mix(in_srgb,var(--color-text-primary)_2.5%,transparent)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--color-border-focus)",
                    on && "bg-(--color-bg-subtle)",
                    "[&:last-child>td]:border-b-0"
                  )}
                >
                  {selectable && (
                    <td className={cn("sticky left-0 z-[1] box-border w-10 border-b border-(--color-border-default) bg-(--color-bg-default) px-2.5 text-center", heights[density], on && "bg-(--color-bg-subtle)")} onClick={(e) => e.stopPropagation()}>
                      <Checkbox aria-label="Select row" checked={on} onCheckedChange={() => setSel(on ? sel.filter((x) => x !== k) : [...sel, k])} />
                    </td>
                  )}
                  {columns.map((c, i) => (
                    <td key={c.key} className={cn(cell(c, i, false), "border-b border-(--color-border-subtle)", heights[density], on && pins[i] !== undefined && "bg-(--color-bg-subtle)")} style={{ left: pins[i] }}>
                      {c.render ? c.render(r) : (r[c.key] as React.ReactNode)}
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      {footer && <div className="border-t border-(--color-border-default) px-3 py-2 text-sm leading-5">{typeof footer === "function" ? footer({ selected: sel }) : footer}</div>}
    </div>
  )
}

export { Table }
export type { TableProps, Column as TableColumn }
