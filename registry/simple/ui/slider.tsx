"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"

import { cn } from "@/lib/utils"

type SliderProps = Omit<SliderPrimitive.Root.Props, "children"> & {
  label?: React.ReactNode
  /** Shows the value (or range) on the right of the label. Default true. */
  showValue?: boolean
  /** Shows min and max under the track. Default true. */
  showMinMax?: boolean
  /** Put before every shown number, such as "$". */
  prefix?: string
  /** Put after every shown number, such as "%". */
  suffix?: string
  hint?: React.ReactNode
  /** Screen-reader names for the two thumbs of a range. */
  thumbLabels?: [string, string]
}

/** One thumb or a range on a 4px track that fills with the brand colour. Built on Base UI Slider. */
function Slider({ className, label, showValue = true, showMinMax = true, prefix = "", suffix = "", hint, thumbLabels = ["Minimum", "Maximum"], min = 0, max = 100, value, defaultValue, onValueChange, ...props }: SliderProps) {
  const initial = value ?? defaultValue ?? min
  const [shown, setShown] = React.useState<number | readonly number[]>(initial)
  const range = Array.isArray(value ?? defaultValue)
  const fmt = (n: number) => `${prefix}${n.toLocaleString()}${suffix}`
  const cur = value ?? shown
  const text = Array.isArray(cur) ? `${fmt(cur[0])} – ${fmt(cur[1])}` : fmt(cur as number)
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      min={min}
      max={max}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(v, d) => { setShown(v as number | number[]); onValueChange?.(v, d) }}
      className={cn("group/slider flex w-full flex-col gap-2 font-sans select-none", className)}
      {...props}
    >
      {(label || showValue) && (
        <div className="flex items-baseline justify-between gap-3">
          {label ? <span className="text-sm leading-5 font-medium text-(--color-text-secondary) group-data-disabled/slider:text-(--color-text-muted)">{label}</span> : <span />}
          {showValue && <span className="text-sm leading-5 font-semibold whitespace-nowrap text-(--color-text-primary) tabular-nums">{text}</span>}
        </div>
      )}
      <SliderPrimitive.Control className="mx-2.5 flex h-6 cursor-pointer touch-none items-center data-disabled:cursor-not-allowed">
        <SliderPrimitive.Track className="relative h-1 w-full rounded-full bg-(--color-bg-hover)">
          <SliderPrimitive.Indicator className="rounded-full bg-(--color-bg-brand) group-data-disabled/slider:bg-(--color-border-strong)" />
          {(range ? [0, 1] : [0]).map((i) => (
            <SliderPrimitive.Thumb
              key={i}
              index={range ? i : undefined}
              aria-label={range ? thumbLabels[i] : typeof label === "string" ? label : undefined}
              className={cn(
                "box-border size-5 rounded-full border border-(--color-border-strong) bg-(--color-bg-default) shadow-(--shadow-100) outline-none",
                "transition-[scale,box-shadow,border-color] duration-(--duration-fast) ease-(--ease-spring)",
                "has-[:focus-visible]:border-(--color-border-focus) has-[:focus-visible]:shadow-[var(--shadow-100),0_0_0_3px_var(--color-border-default)]",
                "data-dragging:scale-110 data-dragging:cursor-grabbing data-dragging:shadow-[var(--shadow-100),0_0_0_3px_var(--color-border-default)]",
                "data-disabled:border-(--color-border-default) data-disabled:shadow-none motion-reduce:transition-none"
              )}
            />
          ))}
        </SliderPrimitive.Track>
      </SliderPrimitive.Control>
      {showMinMax && (
        <div className="-mt-1 flex justify-between text-xs leading-4 text-(--color-text-muted) tabular-nums">
          <span>{fmt(min)}</span>
          <span>{fmt(max)}</span>
        </div>
      )}
      {hint && <p className="m-0 text-sm leading-5 text-(--color-text-tertiary)">{hint}</p>}
    </SliderPrimitive.Root>
  )
}

export { Slider }
export type { SliderProps }
