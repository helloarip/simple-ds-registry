"use client"

import * as React from "react"
import { Progress } from "@base-ui/react/progress"

import { cn } from "@/lib/utils"

type ProgressBarProps = Omit<Progress.Root.Props, "value" | "children"> & {
  /** 0 to max. Leave it out for an indeterminate bar. */
  value?: number | null
  max?: number
  label?: React.ReactNode
  /** Shows the percentage (or valueText) on the right. */
  showValue?: boolean
  /** Such as "3 of 8 files". */
  valueText?: string
  /** A line under the bar, such as "About 2 minutes left". */
  hint?: React.ReactNode
  /** sm 4px, md 8px (default). */
  size?: "sm" | "md"
  /** Default: success at 100%, else default. */
  tone?: "default" | "success" | "negative"
  /** false keeps the default colour at 100%. */
  autoSuccess?: boolean
}

/** A rounded track that fills with the brand colour; green when done, red on failure. */
function ProgressBar({ className, value = null, max = 100, label, showValue, valueText, hint, size = "md", tone, autoSuccess = true, ...props }: ProgressBarProps) {
  const ind = value == null
  const v = ind ? 0 : Math.max(0, Math.min(max, value))
  const pct = (v / max) * 100
  const t = tone ?? (pct >= 100 && autoSuccess && !ind ? "success" : "default")
  const text = valueText ?? (ind ? undefined : `${Math.round(pct)}%`)
  return (
    <Progress.Root
      data-slot="progress-bar"
      value={ind ? null : v}
      max={max}
      getAriaValueText={() => text ?? ""}
      className={cn("flex w-full flex-col gap-2 font-sans", className)}
      {...props}
    >
      {(label || (showValue && !ind)) && (
        <div className="flex items-baseline justify-between gap-3">
          {label ? <Progress.Label className="text-sm leading-5 font-medium text-(--color-text-secondary)">{label}</Progress.Label> : <span />}
          {showValue && !ind && <span className="text-sm leading-5 text-(--color-text-tertiary) tabular-nums">{text}</span>}
        </div>
      )}
      <Progress.Track className={cn("relative block overflow-hidden rounded-full bg-(--color-bg-hover)", size === "sm" ? "h-1" : "h-2")}>
        <Progress.Indicator
          className={cn(
            "block h-full rounded-[inherit] transition-[width,background-color] duration-(--duration-slow) ease-(--ease-spring)",
            t === "success" ? "bg-(--color-border-positive-strong)" : t === "negative" ? "bg-(--color-border-negative-strong)" : "bg-(--color-bg-brand)",
            ind && "absolute w-2/5 animate-[sds-progress-slide_var(--duration-ambient)_var(--ease-in-out)_infinite] motion-reduce:left-0 motion-reduce:w-full motion-reduce:animate-none motion-reduce:opacity-40"
          )}
        />
      </Progress.Track>
      {hint && <div className={cn("text-xs leading-4", t === "negative" ? "text-(--color-text-negative)" : "text-(--color-text-tertiary)")}>{hint}</div>}
    </Progress.Root>
  )
}

export { ProgressBar }
export type { ProgressBarProps }
