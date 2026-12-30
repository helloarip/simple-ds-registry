"use client"

import * as React from "react"
import { IconCheck, IconColorPicker } from "@tabler/icons-react"

import { cn } from "@/lib/utils"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

/** The system palette, 8 × 8: neutral (white → black), then red, amber, green, teal, blue, violet and pink at 100 → 800. */
const PRESETS = [
  ["#FFFFFF", "#F8F8F8", "#D2D2D2", "#A8A8A8", "#6E6E6E", "#3B3B3B", "#313131", "#000000"],
  ["#FFE4E2", "#FECDCA", "#FFAAA6", "#FF716F", "#E64249", "#C52A35", "#A21926", "#790C19"],
  ["#FEE7CB", "#FED29C", "#FAB556", "#DE920B", "#B67702", "#976204", "#794E01", "#593802"],
  ["#D4F6D4", "#B6EBB7", "#8DDA90", "#60BD67", "#3F9D49", "#2A8335", "#1A6A25", "#0E4D18"],
  ["#BFF8F4", "#92EEE8", "#3FDED6", "#00C0B8", "#009D97", "#00837D", "#006965", "#004D49"],
  ["#E1ECFF", "#C9DBFE", "#A6C4FF", "#6B9DFB", "#3279F9", "#245DB2", "#1A4FB5", "#193A81"],
  ["#EBE8FE", "#DAD5FE", "#C3BAFE", "#A691FE", "#8A68F3", "#7351D2", "#5C3DAD", "#432A82"],
  ["#FEE3E8", "#FFCBD5", "#FEA7BA", "#F97096", "#D65078", "#B73B61", "#952A4D", "#6F1B37"],
]
const ROWS = ["Neutral", "Red", "Amber", "Green", "Teal", "Blue", "Violet", "Pink"]
const STEPS = ["100", "200", "300", "400", "500", "600", "700", "800"]
const NEUTRAL = ["White", "Grey 50", "Grey 200", "Grey 300", "Grey 400", "Grey 600", "Charcoal", "Black"]

const norm = (s: string) => { let h = s.trim().replace("#", ""); if (h.length === 3) h = h.split("").map((c) => c + c).join(""); return `#${h.toUpperCase()}` }
const ok = (s: string) => /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.test(s.trim())
function toHsv(hex: string) {
  const n = parseInt(norm(hex).slice(1), 16), r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn
  let h = 0
  if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4
  return { h: (h * 60 + 360) % 360, s: mx ? d / mx : 0, v: mx }
}
function toHex(h: number, s: number, v: number) {
  const f = (n: number) => { const k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)) }
  return `#${[f(5), f(3), f(1)].map((x) => Math.round(x * 255).toString(16).padStart(2, "0")).join("").toUpperCase()}`
}

type ColorPickerProps = {
  /** Hex code, such as "#313131". */
  value?: string
  defaultValue?: string
  /** Called with the upper-case 6-digit hex while dragging, typing, picking a preset or using the eyedropper. */
  onValueChange?: (hex: string) => void
  /** Preset hex codes in rows of up to 8. [] hides the Preset tab. */
  swatches?: string[][]
  defaultTab?: "preset" | "custom"
  disabled?: boolean
  "aria-label"?: string
  className?: string
}

/** A 226×284 colour panel with Preset and Custom tabs: swatches, a saturation area, a hue bar and a hex field. */
function ColorPicker({ value, defaultValue = "#313131", onValueChange, swatches = PRESETS, defaultTab, disabled = false, className, ...rest }: ColorPickerProps) {
  const [inner, setInner] = React.useState(norm(defaultValue))
  const hex = norm(value ?? inner)
  const [hsv, setHsv] = React.useState(() => toHsv(hex))
  React.useEffect(() => { if (toHex(hsv.h, hsv.s, hsv.v) !== hex) setHsv(toHsv(hex)) }, [hex]) // eslint-disable-line react-hooks/exhaustive-deps
  const [draft, setDraft] = React.useState(hex.slice(1))
  React.useEffect(() => setDraft(hex.slice(1)), [hex])
  const emit = (h: string) => { if (value === undefined) setInner(h); onValueChange?.(h) }
  const setFromHsv = (n: { h: number; s: number; v: number }) => { setHsv(n); emit(toHex(n.h, n.s, n.v)) }
  const hasPresets = swatches.length > 0

  const drag = (el: HTMLElement, e: React.PointerEvent, apply: (x: number, y: number) => void) => {
    if (disabled) return
    el.setPointerCapture(e.pointerId)
    const go = (ev: { clientX: number; clientY: number }) => {
      const r = el.getBoundingClientRect()
      apply(Math.min(1, Math.max(0, (ev.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (ev.clientY - r.top) / r.height)))
    }
    go(e)
    const move = (ev: PointerEvent) => go(ev)
    const up = () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up) }
    el.addEventListener("pointermove", move)
    el.addEventListener("pointerup", up)
  }
  const thumb = "pointer-events-none absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_0_2px_var(--white),var(--shadow-200)] transition-[scale] duration-(--duration-fast) ease-(--ease-spring)"
  const eyedrop = async () => {
    const ED = (window as unknown as { EyeDropper?: new () => { open: () => Promise<{ sRGBHex: string }> } }).EyeDropper
    if (!ED) return
    try { const r = await new ED().open(); emit(norm(r.sRGBHex)) } catch { /* cancelled */ }
  }

  return (
    <div
      role="group"
      aria-label={rest["aria-label"] ?? "Color"}
      data-slot="color-picker"
      className={cn(
        "box-border flex h-[284px] w-[226px] flex-col rounded-(--radius-container) border border-(--color-border-subtle) bg-(--color-bg-default) p-3 font-sans shadow-(--shadow-100)",
        disabled && "pointer-events-none opacity-50",
        className
      )}
    >
      <Tabs defaultValue={defaultTab ?? (hasPresets ? "preset" : "custom")} className="flex min-h-0 flex-1 flex-col">
        {hasPresets && (
          <TabsList block className="h-9 p-0.5">
            <TabsTrigger value="preset">Preset</TabsTrigger>
            <TabsTrigger value="custom">Custom</TabsTrigger>
          </TabsList>
        )}
        {hasPresets && (
          <TabsContent value="preset" className="pt-4">
            <div role="grid" aria-label="Preset colors" className="flex flex-col gap-1.5">
              {swatches.map((row, ri) => (
                <div role="row" key={ri} className="flex gap-1.5">
                  {row.map((c, ci) => {
                    const on = norm(c) === hex
                    const nameOf = swatches === PRESETS ? (ri === 0 ? NEUTRAL[ci] : `${ROWS[ri]} ${STEPS[ci]}`) : `Color ${ri * 8 + ci + 1}`
                    return (
                      <button
                        key={c}
                        type="button"
                        role="gridcell"
                        aria-label={`${nameOf}, ${norm(c)}`}
                        aria-pressed={on}
                        disabled={disabled}
                        onClick={() => emit(norm(c))}
                        className={cn(
                          "relative inline-flex size-5 cursor-pointer items-center justify-center rounded-full border-0 p-0 shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--black)_8%,transparent)] outline-none",
                          "after:pointer-events-none after:absolute after:-inset-[3px] after:rounded-full after:border after:border-(--color-border-focus) after:opacity-0 after:transition-opacity after:duration-(--duration-fast)",
                          "hover:after:opacity-100 focus-visible:after:opacity-100",
                          on && "after:opacity-100"
                        )}
                        style={{ background: c }}
                      >
                        {on && <IconCheck className="size-3" stroke={2.5} style={{ color: toHsv(c).v > 0.7 && toHsv(c).s < 0.5 ? "var(--black)" : "var(--white)" }} />}
                      </button>
                    )
                  })}
                </div>
              ))}
            </div>
          </TabsContent>
        )}
        <TabsContent value="custom" className={cn("flex flex-col gap-3", hasPresets ? "pt-3" : "")}>
          <div
            role="slider"
            tabIndex={0}
            aria-label="Saturation and brightness"
            aria-valuetext={`Saturation ${Math.round(hsv.s * 100)}%, brightness ${Math.round(hsv.v * 100)}%`}
            onPointerDown={(e) => drag(e.currentTarget, e, (x, y) => setFromHsv({ ...hsv, s: x, v: 1 - y }))}
            onKeyDown={(e) => {
              const d = e.shiftKey ? 0.1 : 0.01
              const m: Record<string, [number, number]> = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, d], ArrowDown: [0, -d] }
              const k = m[e.key]
              if (k) { e.preventDefault(); setFromHsv({ ...hsv, s: Math.min(1, Math.max(0, hsv.s + k[0])), v: Math.min(1, Math.max(0, hsv.v + k[1])) }) }
            }}
            className="relative h-36 w-full cursor-crosshair touch-none rounded-xl outline-none focus-visible:shadow-[0_0_0_2px_var(--color-border-focus)]"
            style={{ background: `linear-gradient(to top, var(--black), transparent), linear-gradient(to right, var(--white), ${toHex(hsv.h, 1, 1)})` }}
          >
            <span className={thumb} style={{ left: `${hsv.s * 100}%`, top: `${(1 - hsv.v) * 100}%`, background: hex }} />
          </div>
          <div
            role="slider"
            tabIndex={0}
            aria-label="Hue"
            aria-valuemin={0}
            aria-valuemax={360}
            aria-valuenow={Math.round(hsv.h)}
            onPointerDown={(e) => drag(e.currentTarget, e, (x) => setFromHsv({ ...hsv, h: Math.min(359.9, x * 360) }))}
            onKeyDown={(e) => {
              const d = (e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0) * (e.shiftKey ? 10 : 1)
              if (d) { e.preventDefault(); setFromHsv({ ...hsv, h: (hsv.h + d + 360) % 360 }) }
            }}
            className="relative mx-2 h-3 cursor-pointer touch-none rounded-full outline-none focus-visible:shadow-[0_0_0_2px_var(--color-border-focus)]"
            style={{ background: "linear-gradient(to right,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)" }}
          >
            <span className={cn(thumb, "top-1/2")} style={{ left: `${(hsv.h / 360) * 100}%`, background: toHex(hsv.h, 1, 1) }} />
          </div>
          <div className="flex items-center gap-1">
            <span aria-hidden className="size-8 shrink-0 rounded-full shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--black)_8%,transparent)]" style={{ background: hex }} />
            <label className="flex h-8 w-[130px] min-w-0 items-center gap-1 rounded-full border border-(--color-border-strong) pr-1 pl-3 focus-within:border-(--color-border-focus)">
              <span className="sr-only">Hex code</span>
              <input
                value={draft}
                maxLength={7}
                disabled={disabled}
                onChange={(e) => setDraft(e.target.value.replace("#", ""))}
                onKeyDown={(e) => { if (e.key === "Enter") (e.target as HTMLInputElement).blur() }}
                onBlur={() => (ok(draft) ? emit(norm(draft)) : setDraft(hex.slice(1)))}
                className="w-0 min-w-0 flex-1 border-0 bg-transparent p-0 font-mono text-sm leading-5 text-(--color-text-primary) uppercase outline-none"
              />
              <span className="rounded-full bg-(--color-bg-subtle) px-1.5 text-[10px] leading-4 font-medium text-(--color-text-muted)">HEX</span>
            </label>
            <button
              type="button"
              aria-label="Pick a colour from the screen"
              disabled={disabled || typeof window === "undefined" || !("EyeDropper" in window)}
              onClick={eyedrop}
              className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-(--color-border-default) bg-transparent text-(--color-text-secondary) outline-none hover:text-(--color-text-primary) focus-visible:outline-2 focus-visible:outline-(--color-border-focus) disabled:cursor-not-allowed disabled:text-(--color-text-muted)"
            >
              <IconColorPicker className="size-4" stroke={1.875} />
            </button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export { ColorPicker, PRESETS }
export type { ColorPickerProps }
