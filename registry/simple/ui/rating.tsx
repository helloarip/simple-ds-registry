"use client"

import * as React from "react"
import { IconStarFilled } from "@tabler/icons-react"

import { cn } from "@/lib/utils"

const px = { sm: 16, md: 24, lg: 32 }
const WORDS = ["Poor", "Fair", "Good", "Very good", "Excellent"]

type RatingProps = Omit<React.ComponentProps<"div">, "onChange" | "defaultValue"> & {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  /** Number of stars. Default 5. */
  max?: number
  size?: keyof typeof px
  /** Clicking the current star again clears it. Default true. */
  allowClear?: boolean
  /** Words for each value, shown next to the stars and read out. */
  labels?: string[]
  /** Show the word (or the score when read-only) after the stars. Default true. */
  showValue?: boolean
  placeholder?: string
  /** Display only: shows the score and an optional count, such as "4.5 (128)". Takes halves. */
  readOnly?: boolean
  count?: number
  disabled?: boolean
  label?: string
}

/** A row of stars as radio buttons: arrow keys move, hover previews in grey, the pick fills with the brand colour. */
function Rating({
  className, value, defaultValue = 0, onValueChange, max = 5, size = "md", allowClear = true, labels = WORDS, showValue = true,
  placeholder = "No rating", readOnly = false, count, disabled = false, label = "Rating", ...props
}: RatingProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const [hover, setHover] = React.useState(0)
  const v = value ?? inner
  const set = (n: number) => {
    if (readOnly || disabled) return
    const next = allowClear && n === v ? 0 : n
    if (value === undefined) setInner(next)
    onValueChange?.(next)
  }
  const shown = hover || v
  const s = px[size]
  const caption = readOnly ? `${v.toFixed(v % 1 ? 1 : 0)}${count != null ? ` (${count.toLocaleString()})` : ""}` : shown ? labels[Math.ceil(shown) - 1] : placeholder
  return (
    <div data-slot="rating" className={cn("inline-flex items-center gap-3 font-sans", className)} {...props}>
      <div
        role={readOnly ? "img" : "radiogroup"}
        aria-label={readOnly ? `${label}: ${v} out of ${max}` : label}
        aria-disabled={disabled || undefined}
        className={cn("inline-flex items-center", size === "sm" ? "gap-0.5" : "gap-1")}
        onMouseLeave={() => setHover(0)}
        onKeyDown={(e) => {
          if (readOnly || disabled) return
          const k = e.key
          if (k === "ArrowRight" || k === "ArrowUp") { e.preventDefault(); set(Math.min(max, (v || 0) + 1)) }
          if (k === "ArrowLeft" || k === "ArrowDown") { e.preventDefault(); set(Math.max(allowClear ? 0 : 1, v - 1)) }
        }}
      >
        {Array.from({ length: max }, (_, i) => {
          const n = i + 1
          const fill = Math.max(0, Math.min(1, shown - i))
          const preview = hover > 0 && hover !== v
          const star = (
            <span className="relative inline-flex">
              <IconStarFilled width={s} height={s} className="text-(--color-border-strong)" />
              <span className="absolute inset-y-0 left-0 inline-flex overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <IconStarFilled width={s} height={s} className={cn("shrink-0", disabled ? "text-(--color-border-strong)" : preview ? "text-(--color-text-secondary)" : "text-(--color-bg-brand)")} />
              </span>
            </span>
          )
          if (readOnly) return <span key={n} aria-hidden>{star}</span>
          return (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={v === n}
              aria-label={`${n} of ${max}: ${labels[i] ?? n}`}
              tabIndex={(v || 1) === n ? 0 : -1}
              disabled={disabled}
              onClick={() => set(n)}
              onMouseEnter={() => setHover(n)}
              className="inline-flex cursor-pointer rounded-sm border-0 bg-transparent p-0 outline-none transition-[scale] duration-(--duration-fast) ease-(--ease-standard) not-disabled:active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-border-focus) disabled:cursor-not-allowed"
            >
              {star}
            </button>
          )
        })}
      </div>
      {showValue && (
        <span aria-live="polite" className={cn("font-medium tabular-nums", size === "sm" ? "text-xs leading-4" : "text-sm leading-5", !readOnly && "min-w-18", shown || readOnly ? "text-(--color-text-secondary)" : "text-(--color-text-muted)", disabled && "text-(--color-text-muted)")}>
          {caption}
        </span>
      )}
    </div>
  )
}

export { Rating }
export type { RatingProps }
