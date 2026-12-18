"use client"

import * as React from "react"
import { IconClock } from "@tabler/icons-react"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type TimePickerProps = {
  /** 24-hour "HH:mm", such as "09:30". */
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string) => void
  /** Minutes between times. Default 15. */
  step?: number
  /** First and last time in the list, "HH:mm". */
  min?: string
  max?: string
  /** 12h shows "9:30 AM" (default), 24h shows "09:30". The value is always 24-hour. */
  format?: "12h" | "24h"
  size?: "sm" | "md"
  placeholder?: string
  disabled?: boolean
  name?: string
  id?: string
  "aria-label"?: string
  className?: string
}

const toMin = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + m }
const pad = (n: number) => String(n).padStart(2, "0")
function label(t: string, format: "12h" | "24h") {
  if (format === "24h") return t
  const [h, m] = t.split(":").map(Number)
  return `${h % 12 || 12}:${pad(m)} ${h < 12 ? "AM" : "PM"}`
}

/** A field that opens a list of times, every 15 minutes by default. Built on the Select. */
function TimePicker({ value, defaultValue, onValueChange, step = 15, min = "00:00", max = "23:59", format = "12h", size = "md", placeholder = "Select time", disabled, name, id, className, ...rest }: TimePickerProps) {
  const items = React.useMemo(() => {
    const out: { value: string; label: string }[] = []
    for (let t = toMin(min); t <= toMin(max); t += step) {
      const v = `${pad(Math.floor(t / 60))}:${pad(t % 60)}`
      out.push({ value: v, label: label(v, format) })
    }
    return out
  }, [step, min, max, format])
  return (
    <Select items={items} value={value} defaultValue={defaultValue} onValueChange={(v) => v && onValueChange?.(v as string)} disabled={disabled} name={name}>
      <SelectTrigger id={id} size={size} aria-label={rest["aria-label"]} className={className}>
        <IconClock aria-hidden className="size-4 shrink-0 text-(--color-text-tertiary)" stroke={1.875} />
        <SelectValue placeholder={placeholder} className="tabular-nums" />
      </SelectTrigger>
      <SelectContent className="max-h-60">
        {items.map((it) => <SelectItem key={it.value} value={it.value} className="tabular-nums">{it.label}</SelectItem>)}
      </SelectContent>
    </Select>
  )
}

export { TimePicker }
export type { TimePickerProps }
