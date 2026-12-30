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

/** Liquid knob: while dragging, the knob stretches along its motion by speed, then springs back round. */
function useLiquid() {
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
    if (!e.buttons || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const blob = e.currentTarget.querySelector<HTMLElement>("[data-dragging] [data-blob]")
    if (!blob) return
    g.el = blob
    g.t = Math.max(g.t, Math.min(0.4, vel * 0.4))
    if (!g.raf) g.raf = requestAnimationFrame(tick)
  }
  return { onPointerMove }
}

/** One thumb or a range on a 6px track with an ink fill and a 24px liquid knob. Built on Base UI Slider. */
function Slider({ className, label, showValue = true, showMinMax = true, prefix = "", suffix = "", hint, thumbLabels = ["Minimum", "Maximum"], min = 0, max = 100, value, defaultValue, onValueChange, ...props }: SliderProps) {
  const initial = value ?? defaultValue ?? min
  const [shown, setShown] = React.useState<number | readonly number[]>(initial)
  const range = Array.isArray(value ?? defaultValue)
  const fmt = (n: number) => `${prefix}${n.toLocaleString()}${suffix}`
  const cur = value ?? shown
  const liquid = useLiquid()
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
      <SliderPrimitive.Control {...liquid} className="mx-3 flex h-6 cursor-pointer touch-none items-center data-disabled:cursor-not-allowed">
        <SliderPrimitive.Track className="relative h-1.5 w-full rounded-full bg-(--color-bg-hover) in-data-[theme=dark]:bg-(--color-border-default)">
          <SliderPrimitive.Indicator className="rounded-full bg-(--color-text-primary) group-data-disabled/slider:bg-(--color-border-strong)" />
          {(range ? [0, 1] : [0]).map((i) => (
            <SliderPrimitive.Thumb
              key={i}
              index={range ? i : undefined}
              aria-label={range ? thumbLabels[i] : typeof label === "string" ? label : undefined}
              className={cn(
                "size-6 rounded-full outline-none",
                "has-[:focus-visible]:shadow-[0_0_0_2px_var(--color-bg-default),0_0_0_4px_var(--color-border-focus)]",
                "data-dragging:cursor-grabbing data-dragging:shadow-none"
              )}
            >
              <span data-blob aria-hidden className="block size-full rounded-full bg-(--color-text-primary) will-change-transform group-data-disabled/slider:bg-(--color-border-strong)" />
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
