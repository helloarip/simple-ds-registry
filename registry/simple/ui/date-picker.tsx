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
  min?: ISO
  max?: ISO
  isDateDisabled?: (iso: ISO) => boolean
  /** 0 = Sunday (default), 1 = Monday. */
  weekStartsOn?: 0 | 1
  /** Overrides today, for tests. */
  today?: ISO
  className?: string
}

/** A month grid of 36px round days. Arrows move by day and week, Page Up/Down by month, Enter picks. */
function Calendar({ value, onSelect, range = false, min, max, isDateDisabled, weekStartsOn = 0, today: todayProp, className }: CalendarProps) {
  const today = todayProp ?? iso(new Date())
  const sel = (Array.isArray(value) ? value : value ? [value] : []).filter(Boolean) as ISO[]
  const [focus, setFocus] = React.useState<ISO>(sel[0] ?? today)
  const [hover, setHover] = React.useState<ISO | null>(null)
  const month = parse(focus)
  const first = new Date(month.getFullYear(), month.getMonth(), 1)
  const start = addDays(first, -((first.getDay() - weekStartsOn + 7) % 7))
  const days = Array.from({ length: 42 }, (_, i) => addDays(start, i))
  const weeks = Array.from({ length: 6 }, (_, w) => days.slice(w * 7, w * 7 + 7)).filter((w, i) => i < 5 || w.some((d) => d.getMonth() === month.getMonth()))
  const names = Array.from({ length: 7 }, (_, i) => new Date(2024, 0, 7 + weekStartsOn + i).toLocaleDateString("en-US", { weekday: "short" }).slice(0, 2))
  const off = (s: ISO) => (min && s < min) || (max && s > max) || !!isDateDisabled?.(s)
  const grid = React.useRef<HTMLTableElement>(null)
  React.useEffect(() => {
    if (grid.current?.contains(document.activeElement)) grid.current.querySelector<HTMLButtonElement>(`[data-iso="${focus}"]`)?.focus()
  }, [focus])
  const pick = (s: ISO) => {
    if (off(s)) return
    if (!range) return onSelect?.(s)
    if (sel.length !== 1) return onSelect?.([s])
    onSelect?.(s < sel[0] ? [s, sel[0]] : [sel[0], s])
  }
  const [lo, hi] = range && sel.length === 1 && hover ? [sel[0], hover].sort() : [sel[0], sel[1] ?? sel[0]]
  const nav = "inline-flex size-8 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-(--color-text-secondary) outline-none hover:bg-(--color-bg-hover) hover:text-(--color-text-primary) focus-visible:outline-2 focus-visible:outline-(--color-border-focus)"
  return (
    <div data-slot="calendar" className={cn("w-max p-3 font-sans text-(--color-text-primary)", className)}>
      <div className="mb-2 flex items-center justify-between">
        <button type="button" aria-label="Previous month" className={nav} onClick={() => setFocus(iso(addMonths(month, -1)))}><IconChevronLeft className="size-4" stroke={1.875} /></button>
        <span aria-live="polite" className="text-sm leading-5 font-semibold">{month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span>
        <button type="button" aria-label="Next month" className={nav} onClick={() => setFocus(iso(addMonths(month, 1)))}><IconChevronRight className="size-4" stroke={1.875} /></button>
      </div>
      <table ref={grid} role="grid" className="m-0 border-collapse border-spacing-0" onMouseLeave={() => setHover(null)}>
        <thead>
          <tr>{names.map((n) => <th key={n} scope="col" className="h-7 w-9 p-0 text-center text-xs leading-4 font-medium text-(--color-text-tertiary)">{n}</th>)}</tr>
        </thead>
        <tbody>
          {weeks.map((w, wi) => (
            <tr key={wi}>
              {w.map((d) => {
                const s = iso(d)
                const outside = d.getMonth() !== month.getMonth()
                const picked = sel.includes(s)
                const inRange = range && lo && hi && lo !== hi && s >= lo && s <= hi
                return (
                  <td
                    key={s}
                    className={cn(
                      "relative py-px text-center",
                      inRange && "before:absolute before:inset-x-0 before:inset-y-px before:bg-(--color-bg-hover)",
                      inRange && s === lo && "before:left-1/2",
                      inRange && s === hi && "before:right-1/2"
                    )}
                  >
                    <button
                      type="button"
                      data-iso={s}
                      tabIndex={s === focus ? 0 : -1}
                      disabled={!!off(s)}
                      aria-pressed={picked}
                      aria-current={s === today ? "date" : undefined}
                      aria-label={d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
                      onClick={() => { setFocus(s); pick(s) }}
                      onMouseEnter={() => setHover(s)}
                      onKeyDown={(e) => {
                        const k = e.key
                        const move = k === "ArrowLeft" ? -1 : k === "ArrowRight" ? 1 : k === "ArrowUp" ? -7 : k === "ArrowDown" ? 7 : 0
                        if (move) { e.preventDefault(); setFocus(iso(addDays(d, move))) }
                        if (k === "PageUp" || k === "PageDown") { e.preventDefault(); setFocus(iso(addMonths(d, k === "PageUp" ? -1 : 1))) }
                        if (k === "Home" || k === "End") { e.preventDefault(); const dow = (d.getDay() - weekStartsOn + 7) % 7; setFocus(iso(addDays(d, k === "Home" ? -dow : 6 - dow))) }
                      }}
                      className={cn(
                        "relative z-[1] box-border size-9 cursor-pointer rounded-full border-0 bg-transparent p-0 font-sans text-sm leading-5 font-medium text-(--color-text-primary) tabular-nums outline-none",
                        "transition-[background-color,color,scale] duration-(--duration-fast) ease-(--ease-standard) not-disabled:active:scale-[0.96]",
                        "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--color-border-focus)",
                        !picked && "not-disabled:hover:bg-(--color-bg-hover)",
                        inRange && !picked && "not-disabled:hover:bg-(--color-border-strong)",
                        outside && "text-(--color-text-muted)",
                        s === today && "font-semibold after:absolute after:bottom-[5px] after:left-1/2 after:-ml-0.5 after:size-1 after:rounded-full after:bg-current",
                        picked && "bg-(--color-bg-brand) text-(--color-text-inverse)",
                        "disabled:cursor-not-allowed disabled:text-(--color-text-muted) disabled:line-through disabled:opacity-60"
                      )}
                    >
                      {d.getDate()}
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
