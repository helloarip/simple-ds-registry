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
  /** Screen-reader names for the thumbs. Default ["Minimum", "Maximum"] for two, "Value 1"… for more. */
  thumbLabels?: string[]
  /** Shows a dot at every step on the track, for stepped values. */
  ticks?: boolean
  /** Liquid thumb: stretches along its motion while dragged and springs back. Default true. */
  animated?: boolean
}

/** Liquid thumb: while dragging, the thumb stretches along its motion by speed, then springs back round. */
function useLiquid(on: boolean) {
  const st = React.useRef({ s: 0, t: 0, raf: 0, x: 0, at: 0, el: null as HTMLElement | null })
  React.useEffect(() => () => cancelAnimationFrame(st.current.raf), [])
  const tick = () => {
    const g = st.current
    g.s += (g.t - g.s) * 0.35
    g.t *= 0.84
    const done = g.s < 0.002 && g.t < 0.002
    if (done) g.s = g.t = 0
    if (g.el) g.el.style.transform = g.s ? `scale(${(1 + g.s).toFixed(3)},${(1 - g.s * 0.55).toFixed(3)})` : ""
    g.raf = done ? 0 : requestAnimationFrame(tick)
  }
  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const g = st.current
    const now = performance.now()
    const vel = Math.abs(e.clientX - g.x) / Math.max(8, now - g.at)
    g.x = e.clientX
    g.at = now
    if (!on || !e.buttons || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const blob = e.currentTarget.querySelector<HTMLElement>("[data-dragging] [data-blob]")
    if (!blob) return
    g.el = blob
    g.t = Math.max(g.t, Math.min(0.4, vel * 0.4))
    if (!g.raf) g.raf = requestAnimationFrame(tick)
  }
  return { onPointerMove }
}

/** One thumb, a range, or several thumbs on a 4px track that fills with the brand colour; optional step dots and a liquid thumb. Built on Base UI Slider. */
function Slider({ className, label, showValue = true, showMinMax = true, prefix = "", suffix = "", hint, thumbLabels, ticks = false, animated = true, min = 0, max = 100, step = 1, value, defaultValue, onValueChange, ...props }: SliderProps) {
  const initial = value ?? defaultValue ?? min
  const [shown, setShown] = React.useState<number | readonly number[]>(initial)
  const range = Array.isArray(value ?? defaultValue)
  const fmt = (n: number) => `${prefix}${n.toLocaleString()}${suffix}`
  const cur = value ?? shown
  const list: readonly number[] = Array.isArray(cur) ? cur : [cur as number]
  const text = list.length === 2 ? `${fmt(list[0])} – ${fmt(list[1])}` : list.map(fmt).join(", ")
  const names = thumbLabels ?? (list.length === 2 ? ["Minimum", "Maximum"] : list.map((_, i) => `Value ${i + 1}`))
  const lo = range ? list[0] : min
  const hi = list[list.length - 1]
  const pct = (n: number) => (max === min ? 0 : ((n - min) / (max - min)) * 100)
  const dots = ticks && (max - min) / step <= 100 ? Array.from({ length: Math.round((max - min) / step) + 1 }, (_, i) => min + i * step) : []
  const liquid = useLiquid(animated)
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      min={min}
      max={max}
      step={step}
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
      <SliderPrimitive.Control {...liquid} className="mx-2.5 flex h-6 cursor-pointer touch-none items-center data-disabled:cursor-not-allowed">
        <SliderPrimitive.Track className="relative h-1 w-full rounded-full bg-(--color-bg-hover)">
          <SliderPrimitive.Indicator className="rounded-full bg-(--color-bg-brand) group-data-disabled/slider:bg-(--color-border-strong)" />
          {dots.map((t) => (
            <span
              key={t}
              aria-hidden
              style={{ left: `${pct(t)}%` }}
              className={cn("pointer-events-none absolute top-1/2 -mt-0.5 -ml-0.5 size-1 rounded-full", t > lo && t < hi ? "bg-(--color-bg-default) opacity-70" : "bg-(--color-border-strong)")}
            />
          ))}
          {list.map((_, i) => (
            <SliderPrimitive.Thumb
              key={i}
              index={range ? i : undefined}
              aria-label={range ? (typeof label === "string" ? `${label} ${names[i].toLowerCase()}` : names[i]) : typeof label === "string" ? label : undefined}
              className={cn(
                "group/thumb size-5 rounded-full outline-none data-dragging:cursor-grabbing"
              )}
            >
              <span
                data-blob
                aria-hidden
                className={cn(
                  "block size-full box-border rounded-full border border-(--color-border-strong) bg-(--color-bg-default) shadow-(--shadow-100) will-change-transform",
                  "transition-[box-shadow,border-color] duration-(--duration-fast) ease-(--ease-standard)",
                  "group-has-[:focus-visible]/thumb:border-(--color-border-focus) group-has-[:focus-visible]/thumb:shadow-[var(--shadow-100),0_0_0_3px_var(--color-border-default)]",
                  "group-data-dragging/thumb:border-(--color-border-focus) group-data-dragging/thumb:shadow-[var(--shadow-100),0_0_0_3px_var(--color-border-default)]",
                  "group-data-disabled/slider:border-(--color-border-default) group-data-disabled/slider:shadow-none"
                )}
              />
            </SliderPrimitive.Thumb>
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
