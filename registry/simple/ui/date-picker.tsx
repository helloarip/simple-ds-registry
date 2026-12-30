"use client"

import * as React from "react"
import { IconCalendar, IconChevronDown, IconChevronLeft, IconChevronRight } from "@tabler/icons-react"

import { cn } from "@/lib/utils"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

type ISO = string
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
const parse = (s: ISO) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d) }
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const addMonths = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), 28))
const fmtLong = (s: ISO) => parse(s).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })

type CalendarProps = {
  /** One ISO date, or [start, end] with range. */
  value?: ISO | ISO[] | null
  onSelect?: (value: ISO | ISO[]) => void
  range?: boolean
  /** Months side by side: 2 (default for a range) or 1. */
  months?: 1 | 2
  min?: ISO
  max?: ISO
  /** Blocks every day before today. */
  disablePast?: boolean
  isDateDisabled?: (iso: ISO) => boolean
  /** 0 = Sunday (default), 1 = Monday. */
  weekStartsOn?: 0 | 1
  /** Overrides today, for tests. */
  today?: ISO
  className?: string
}

const monthStart = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1)

/**
 * Airbnb-style calendar: one or two months side by side, 48px round days, other months' days left blank,
 * past or blocked days muted, picked days a solid ink circle, the range a bg-subtle band rounded at row ends.
 * Arrows move by day and week, Page Up/Down by month, Enter picks.
 */
function Calendar({ value, onSelect, range = false, months, min, max, disablePast = false, isDateDisabled, weekStartsOn = 0, today: todayProp, className }: CalendarProps) {
  const today = todayProp ?? iso(new Date())
  const lowest = disablePast && (!min || min < today) ? today : min
  const count = months ?? (range ? 2 : 1)
  const sel = (Array.isArray(value) ? value : value ? [value] : []).filter(Boolean) as ISO[]
  const [focus, setFocus] = React.useState<ISO>(sel[0] ?? (lowest && today < lowest ? lowest : today))
  const [view, setView] = React.useState(() => monthStart(parse(focus)))
  const [hover, setHover] = React.useState<ISO | null>(null)
  const shown = Array.from({ length: count }, (_, i) => new Date(view.getFullYear(), view.getMonth() + i, 1))
  const lastShown = shown[shown.length - 1]
  const names = Array.from({ length: 7 }, (_, i) => new Date(2024, 0, 7 + weekStartsOn + i).toLocaleDateString("en-US", { weekday: "short" }).slice(0, 2))
  const off = (s: ISO) => !!((lowest && s < lowest) || (max && s > max) || isDateDisabled?.(s))
  const root = React.useRef<HTMLDivElement>(null)
  const go = (s: ISO) => {
    const m = monthStart(parse(s))
    if (m < view) setView(m)
    else if (m > lastShown) setView(new Date(m.getFullYear(), m.getMonth() - (count - 1), 1))
    setFocus(s)
  }
  const page = (n: number) => {
    const nv = new Date(view.getFullYear(), view.getMonth() + n, 1)
    setView(nv)
    const end = new Date(nv.getFullYear(), nv.getMonth() + count, 0)
    const f = parse(focus)
    if (f < nv || f > end) setFocus(iso(n > 0 ? nv : end))
  }
  React.useEffect(() => {
    if (root.current?.contains(document.activeElement)) root.current.querySelector<HTMLButtonElement>(`[data-iso="${focus}"]`)?.focus()
  }, [focus])
  const pick = (s: ISO) => {
    if (off(s)) return
    if (!range) return onSelect?.(s)
    if (sel.length !== 1) return onSelect?.([s])
    onSelect?.(s < sel[0] ? [s, sel[0]] : [sel[0], s])
  }
  const [lo, hi] = range && sel.length === 1 && hover ? [sel[0], hover].sort() : [sel[0], sel[1] ?? sel[0]]
  const nav = "absolute top-6 inline-flex size-8 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-(--color-text-primary) outline-none not-disabled:hover:bg-(--color-bg-hover) focus-visible:outline-2 focus-visible:outline-(--color-border-focus) disabled:cursor-not-allowed disabled:text-(--color-text-muted) disabled:opacity-50"
  const band = "before:absolute before:inset-0 before:bg-(--color-bg-subtle) in-data-[theme=dark]:before:bg-(--color-bg-hover)"
  return (
    <div ref={root} data-slot="calendar" className={cn("relative w-max px-6 pt-6 pb-4 font-sans text-(--color-text-primary)", className)} onMouseLeave={() => setHover(null)}>
      <button type="button" aria-label="Previous month" disabled={!!lowest && view <= monthStart(parse(lowest))} className={cn(nav, "left-6")} onClick={() => page(-1)}><IconChevronLeft className="size-4" stroke={1.875} /></button>
      <button type="button" aria-label="Next month" disabled={!!max && lastShown >= monthStart(parse(max))} className={cn(nav, "right-6")} onClick={() => page(1)}><IconChevronRight className="size-4" stroke={1.875} /></button>
      <div className="flex gap-16">
        {shown.map((m) => {
          const last = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate()
          const lead = (m.getDay() - weekStartsOn + 7) % 7
          const weeks = Math.ceil((lead + last) / 7)
          const title = m.toLocaleDateString("en-US", { month: "long", year: "numeric" })
          return (
            <div key={title} className="flex flex-col gap-4">
              <div aria-live="polite" className="flex h-8 items-center justify-center text-base leading-6 font-semibold">{title}</div>
              <table role="grid" aria-label={title} className="m-0 border-separate border-spacing-x-0 border-spacing-y-0.5">
                <thead>
                  <tr>{names.map((n) => <th key={n} scope="col" className="h-8 w-12 p-0 text-center text-xs leading-4 font-medium text-(--color-text-tertiary)">{n}</th>)}</tr>
                </thead>
                <tbody>
                  {Array.from({ length: weeks }, (_, w) => (
                    <tr key={w}>
                      {Array.from({ length: 7 }, (_, c) => {
                        const k = w * 7 + c - lead + 1
                        if (k < 1 || k > last) return <td key={c} className="size-12 p-0" />
                        const d = new Date(m.getFullYear(), m.getMonth(), k)
                        const s = iso(d)
                        const picked = s === lo || s === hi ? sel.includes(s) || s === hover : false
                        const both = range && lo && hi && lo !== hi
                        const inside = both && s > lo && s < hi
                        const rowStart = c === 0 || k === 1
                        const rowEnd = c === 6 || k === last
                        return (
                          <td
                            key={c}
                            className={cn(
                              "relative size-12 p-0 text-center",
                              inside && band,
                              inside && rowStart && "before:rounded-l-(--radius-md)",
                              inside && rowEnd && "before:rounded-r-(--radius-md)",
                              both && s === lo && !rowEnd && cn(band, "before:left-1/2"),
                              both && s === hi && !rowStart && cn(band, "before:right-1/2")
                            )}
                          >
                            <button
                              type="button"
                              data-iso={s}
                              tabIndex={s === focus ? 0 : -1}
                              disabled={off(s)}
                              aria-pressed={picked}
                              aria-current={s === today ? "date" : undefined}
                              aria-label={d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
                              onClick={() => { setFocus(s); pick(s) }}
                              onMouseEnter={() => setHover(s)}
                              onKeyDown={(e) => {
                                const key = e.key
                                const step = key === "ArrowLeft" ? -1 : key === "ArrowRight" ? 1 : key === "ArrowUp" ? -7 : key === "ArrowDown" ? 7 : 0
                                if (step) { e.preventDefault(); go(iso(addDays(d, step))) }
                                if (key === "PageUp" || key === "PageDown") { e.preventDefault(); go(iso(addMonths(d, key === "PageUp" ? -1 : 1))) }
                                if (key === "Home" || key === "End") { e.preventDefault(); const dow = (d.getDay() - weekStartsOn + 7) % 7; go(iso(addDays(d, key === "Home" ? -dow : 6 - dow))) }
                              }}
                              className={cn(
                                "relative z-[1] box-border size-12 cursor-pointer rounded-full border-0 bg-transparent p-0 font-sans text-sm leading-5 font-semibold text-(--color-text-primary) tabular-nums outline-none",
                                "shadow-[inset_0_0_0_1px_transparent] transition-[background-color,color,box-shadow,scale] duration-(--duration-fast) ease-(--ease-standard) not-disabled:active:scale-[0.96]",
                                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-border-focus)",
                                !picked && "not-disabled:hover:shadow-[inset_0_0_0_1px_var(--color-text-primary)]",
                                picked && "bg-(--color-text-primary) text-(--color-bg-default)",
                                "disabled:cursor-not-allowed disabled:font-medium disabled:text-(--color-text-muted)"
                              )}
                            >
                              {k}
                            </button>
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        })}
      </div>
      {range && (
        <div className="mt-4 flex items-center justify-between gap-4 text-sm leading-5 text-(--color-text-tertiary)">
          <span>{sel.length === 1 ? "Pick an end date" : "Pick a start date"}</span>
          {sel.length > 0 && (
            <button type="button" onClick={() => onSelect?.([])} className="cursor-pointer rounded-(--radius-sm) border-0 bg-transparent p-0 font-sans text-sm leading-5 font-semibold text-(--color-text-primary) underline underline-offset-3 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-border-focus)">
              Clear dates
            </button>
          )}
        </div>
      )}
    </div>
  )
}

type DatePickerProps = Omit<CalendarProps, "onSelect" | "className"> & {
  defaultValue?: ISO | ISO[] | null
  onValueChange?: (value: ISO | ISO[]) => void
  size?: "sm" | "md"
  placeholder?: string
  disabled?: boolean
  id?: string
  "aria-label"?: string
  className?: string
}

/** A field that opens a calendar in a popover. Picks one date, or a start and end with `range`. */
function DatePicker({ value, defaultValue = null, onValueChange, range = false, size = "md", placeholder, disabled, id, className, ...rest }: DatePickerProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const [open, setOpen] = React.useState(false)
  const v = value === undefined ? inner : value
  const list = (Array.isArray(v) ? v : v ? [v] : []) as ISO[]
  const text = list.length ? list.map(fmtLong).join(" – ") : placeholder ?? (range ? "Select dates" : "Select date")
  const { "aria-label": aria, ...cal } = rest
  const calRef = React.useRef<HTMLDivElement>(null)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        id={id}
        disabled={disabled}
        aria-label={aria}
        aria-haspopup="dialog"
        className={cn(
          "flex w-full min-w-0 cursor-pointer items-center gap-2 rounded-(--radius-control) border border-(--color-border-default) bg-(--color-bg-default) pr-2.5 pl-3 text-left font-sans outline-none",
          "transition-[border-color,box-shadow] duration-(--duration-fast) ease-(--ease-standard) hover:border-(--color-border-strong) data-popup-open:border-(--color-border-strong) data-popup-open:shadow-[0_0_0_3px_var(--color-border-default)] focus-visible:border-(--color-border-strong) focus-visible:shadow-[0_0_0_3px_var(--color-border-default)]",
          "disabled:cursor-not-allowed disabled:border-(--color-border-subtle) disabled:bg-(--color-bg-subtle) disabled:text-(--color-text-muted)",
          size === "sm" ? "h-8 text-sm leading-5" : "h-10 text-base leading-6",
          className
        )}
      >
        <IconCalendar aria-hidden className="size-4 shrink-0 text-(--color-text-tertiary)" stroke={1.875} />
        <span className={cn("min-w-0 flex-1 truncate tabular-nums", list.length ? "text-(--color-text-primary)" : "text-(--color-text-muted)")}>{text}</span>
        <IconChevronDown aria-hidden className="size-4 shrink-0 text-(--color-text-secondary)" stroke={1.875} />
      </PopoverTrigger>
      <PopoverContent padding="none" aria-label={range ? "Choose dates" : "Choose a date"} initialFocus={() => calRef.current?.querySelector<HTMLElement>('[data-iso][tabindex="0"]') ?? true}>
        <div ref={calRef}>
        <Calendar
          {...cal}
          range={range}
          value={v}
          onSelect={(next) => {
            if (value === undefined) setInner(next)
            onValueChange?.(next)
            if (!range || (Array.isArray(next) && next.length === 2)) setOpen(false)
          }}
        />
        </div>
      </PopoverContent>
    </Popover>
  )
}

export { DatePicker, Calendar }
export type { DatePickerProps, CalendarProps }
