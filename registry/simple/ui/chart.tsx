"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/* Chart (Figma 562:4519): a titled card with a breakdown bar, line, bar or pie chart.
   Colours come in pairs (a 400 fill with a 500 edge); breakdown, bar and pie fills carry a 30% white hatch. */

type Tone = "blue" | "violet" | "lavender" | "sky" | "neutral"
const TONES: Record<Tone, { fill: string; edge: string; halo: string }> = {
  blue: { fill: "var(--blue-400)", edge: "var(--blue-500)", halo: "var(--blue-100)" },
  violet: { fill: "var(--violet-400)", edge: "var(--violet-500)", halo: "var(--violet-100)" },
  lavender: { fill: "var(--violet-100)", edge: "var(--violet-200)", halo: "var(--violet-50)" },
  sky: { fill: "var(--blue-200)", edge: "var(--blue-300)", halo: "var(--blue-50)" },
  neutral: { fill: "var(--neutral-200)", edge: "var(--neutral-300)", halo: "var(--neutral-100)" },
}
const ORDER: Tone[] = ["blue", "violet", "lavender", "sky", "neutral"]
const toneOf = (t: Tone | undefined, i: number) => TONES[t ?? ORDER[i % ORDER.length]]
const HATCH = "repeating-linear-gradient(120deg, rgba(255,255,255,.3) 0 3px, transparent 3px 7.5px)"

export type ChartDatum = { label: string; value: number; tone?: Tone }
export type ChartSeries = { name: string; values: number[]; tone?: Tone }

type ChartProps = Omit<React.ComponentProps<"section">, "title"> & {
  /** breakdown (default), line, bar or pie. */
  type?: "breakdown" | "line" | "bar" | "pie"
  title?: React.ReactNode
  /** Node at the right of the title, e.g. a period select. */
  action?: React.ReactNode
  /** Parts for breakdown and pie. */
  data?: ChartDatum[]
  /** Big number for breakdown and pie; defaults to the sum of data. */
  total?: number
  totalLabel?: string
  /** X-axis labels for line and bar. */
  labels?: string[]
  series?: ChartSeries[]
  /** Top of the y axis; defaults to a round number above the largest value. */
  max?: number
  ticks?: number
  /** Column with the marker and value pill; hover moves it. Default: the last label. */
  highlight?: number
  /** Series shown in the pill. Default: the last series. */
  focusSeries?: number
  legend?: boolean
  format?: (value: number) => React.ReactNode
  formatTick?: (value: number) => React.ReactNode
}

function niceMax(v: number) {
  if (v <= 0) return 4
  const mag = Math.pow(10, Math.floor(Math.log10(v)))
  for (const s of [1, 2, 2.5, 5, 10]) if (s * mag * 5 >= v) return s * mag * 5
  return 50 * mag
}

function useShown() {
  const [shown, setShown] = React.useState(false)
  React.useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return setShown(true)
    let b = 0
    const a = requestAnimationFrame(() => { b = requestAnimationFrame(() => setShown(true)) })
    return () => { cancelAnimationFrame(a); cancelAnimationFrame(b) }
  }, [])
  return shown
}

function Dot({ tone, size }: { tone: { fill: string; edge: string }; size: number }) {
  return <span aria-hidden className="shrink-0 rounded-full border" style={{ width: size, height: size, background: tone.fill, borderColor: tone.edge }} />
}

type HoverProps = { hover: number | null; setHover: (i: number | null) => void }
const dimmed = (hover: number | null, i: number) => hover != null && hover !== i && "opacity-40"

function Rows({ data, format, hover, setHover, onPick }: { data: ChartDatum[]; format?: ChartProps["format"]; onPick?: (i: number) => void } & HoverProps) {
  return (
    <ul className="m-0 flex list-none flex-col gap-3 p-0 pt-2.5">
      {data.map((d, i) => (
        <li key={d.label} onPointerEnter={(e) => { if (e.pointerType !== "touch") setHover(i) }} onPointerLeave={() => setHover(null)} onClick={() => onPick?.(i)}
          className={cn("flex cursor-pointer items-center justify-between gap-3 text-sm leading-5 transition-opacity", dimmed(hover, i))}>
          <span className="flex min-w-0 items-center gap-1.5 text-(--color-text-secondary)"><Dot tone={toneOf(d.tone, i)} size={12} />{d.label}</span>
          <span className="font-medium text-(--color-text-primary)">{format ? format(d.value) : d.value}</span>
        </li>
      ))}
    </ul>
  )
}

function Breakdown({ data = [], total, totalLabel = "Total", format }: ChartProps) {
  /* no entrance animation: the split bar is drawn at its final widths */
  const [hover, setHoverRaw] = React.useState<number | null>(null)
  const [pin, setPin] = React.useState<number | null>(null)
  const cur = hover ?? pin
  const setHover = (i: number | null) => setHoverRaw(i)
  const sum = data.reduce((a, d) => a + (+d.value || 0), 0)
  return (
    <>
      <div className="flex flex-col">
        <p className="m-0 text-[32px] leading-10 font-medium tracking-[-0.005em] text-(--color-text-primary)">{format ? format(total ?? sum) : total ?? sum}</p>
        <p className="m-0 mb-2 text-sm leading-5 text-(--color-text-secondary)">{totalLabel}</p>
        <div role="img" aria-label={data.map((d) => `${d.label} ${d.value}`).join(", ")} className="flex h-4 gap-0.5 overflow-clip">
          {data.map((d, i) => d.value > 0 && (
            <span key={d.label} onPointerEnter={(e) => { if (e.pointerType !== "touch") setHover(i) }} onPointerLeave={() => setHover(null)} onClick={() => setPin((p) => (p === i ? null : i))}
              className={cn("h-4 min-w-0 basis-0 cursor-pointer rounded-full border transition-opacity", dimmed(cur, i))}
              style={{ flexGrow: d.value, backgroundColor: toneOf(d.tone, i).fill, backgroundImage: HATCH, borderColor: toneOf(d.tone, i).edge }} />
          ))}
        </div>
      </div>
      <Rows data={data} format={format} hover={cur} setHover={setHover} onPick={(i) => setPin((p) => (p === i ? null : i))} />
    </>
  )
}

function Pie({ data = [], total, totalLabel, format }: ChartProps) {
  /* Figma 563:505: solid fills with a 2px inner edge, the total alone in the middle;
     like breakdown, hover (tap on touch) keeps one part and dims the rest, with a tooltip naming it */
  const shown = useShown()
  const id = React.useId().replace(/:/g, "")
  const [hover, setHover] = React.useState<number | null>(null)
  const [pin, setPin] = React.useState<number | null>(null)
  const cur = hover ?? pin
  const sum = data.reduce((a, d) => a + (+d.value || 0), 0) || 1
  const shownTotal = total ?? data.reduce((a, d) => a + (+d.value || 0), 0)
  const R = 60, r = 38, C = 70, gap = data.length > 1 ? 0.035 : 0
  const P = (rad: number, ang: number) => [C + rad * Math.cos(ang), C + rad * Math.sin(ang)] as const
  const pt = (rad: number, ang: number) => P(rad, ang).map((n) => n.toFixed(2)).join(" ")
  const arc = (s: number, e: number) => {
    const big = e - s > Math.PI ? 1 : 0
    return `M${pt(R, s)}A${R} ${R} 0 ${big} 1 ${pt(R, e)}L${pt(r, e)}A${r} ${r} 0 ${big} 0 ${pt(r, s)}Z`
  }
  const hoverProps = (i: number) => ({
    onPointerEnter: (e: React.PointerEvent) => { if (e.pointerType !== "touch") setHover(i) },
    onPointerLeave: () => setHover(null),
    onClick: () => setPin((p) => (p === i ? null : i)),
  })
  let at = -Math.PI / 2
  const slices = data.map((d, i) => {
    const span = (d.value / sum) * Math.PI * 2, s = at + gap / 2, e = at + span - gap / 2
    at += span
    return { d, i, s, e, mid: P(R, (s + e) / 2) }
  })
  const tip = cur != null ? slices[cur] : undefined
  return (
    <>
      <div className="relative my-1 size-[140px] self-center">
        <svg width={140} height={140} viewBox="0 0 140 140" role="img"
          aria-label={`${totalLabel ? `${totalLabel} ${shownTotal}: ` : ""}${data.map((d) => `${d.label} ${d.value}`).join(", ")}`}>
          <g className={cn("origin-center transition-[transform,opacity] duration-[800ms] ease-(--ease-standard) motion-reduce:transition-none", shown ? "opacity-100" : "-rotate-90 scale-90 opacity-0")}>
            {slices.map(({ d, i, s, e }) => {
              if (e <= s) return null
              const t = toneOf(d.tone, i)
              return (
                <g key={d.label} {...hoverProps(i)} className={cn("cursor-pointer transition-opacity", dimmed(cur, i))}>
                  <clipPath id={`${id}-${i}`}><path d={arc(s, e)} /></clipPath>
                  <path d={arc(s, e)} fill={t.fill} stroke={t.edge} strokeWidth={2} clipPath={`url(#${id}-${i})`} />
                </g>
              )
            })}
          </g>
        </svg>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <p className="m-0 text-2xl leading-8 font-medium tracking-[-0.005em] text-(--color-text-primary)">{format ? format(shownTotal) : shownTotal}</p>
        </div>
        {tip && (
          <div role="tooltip" className="pointer-events-none absolute z-[2] -translate-x-1/2 translate-y-[calc(-100%+2px)] rounded-full bg-(--color-text-primary) px-2 py-0.5 text-xs leading-4 font-medium whitespace-nowrap text-(--color-bg-default) shadow-[0_0_0_1px_rgba(10,10,10,.04),0_8px_20px_-6px_rgba(10,10,10,.12)]"
            style={{ left: tip.mid[0], top: tip.mid[1] }}>
            {tip.d.label}
          </div>
        )}
      </div>
      <ul className="m-0 flex list-none flex-col gap-3 p-0 pt-2.5">
        {data.map((d, i) => (
          <li key={d.label} {...hoverProps(i)} className={cn("flex cursor-pointer items-center justify-between gap-3 text-sm leading-5 transition-opacity", dimmed(cur, i))}>
            <span className="flex min-w-0 items-center gap-1.5 text-(--color-text-secondary)"><Dot tone={toneOf(d.tone, i)} size={12} />{d.label}</span>
            <span className="font-medium text-(--color-text-primary)">{format ? format(d.value) : d.value}</span>
          </li>
        ))}
      </ul>
    </>
  )
}

function Plot({ kind, labels = [], series = [], max: maxProp, ticks = 5, highlight, focusSeries, format, formatTick }: ChartProps & { kind: "line" | "bar" }) {
  const shown = useShown()
  const id = React.useId().replace(/:/g, "")
  const [hover, setHover] = React.useState<number | null>(null)
  const n = labels.length
  const max = maxProp ?? niceMax(Math.max(0, ...series.flatMap((s) => s.values)))
  const W = 312, H = 176, top = 8, bottom = 148, x0 = 22, x1 = 310
  const px0 = 36, px1 = 296
  const X = (i: number) => (n <= 1 ? (px0 + px1) / 2 : px0 + ((px1 - px0) * i) / (n - 1))
  const Y = (v: number) => bottom - ((bottom - top) * Math.min(v, max)) / max
  const hi = hover ?? highlight ?? n - 1
  const fi = focusSeries ?? series.length - 1
  const fs = series[fi] ?? series[0]
  const ft = toneOf(fs?.tone, fi)
  const fv = fs?.values[hi]
  const hx = X(hi), hy = fv != null ? Y(fv) : top
  const pillW = 24 + String(labels[hi]).length * 6.2 + String(fv).length * 7
  const cw = n > 1 ? (px1 - px0) / (n - 1) : px1 - px0
  const k = series.length || 1, bw = 8, gw = k * bw + (k - 1) * 2
  return (
    <div className="relative w-[312px] max-w-full">
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block h-auto max-w-full overflow-visible" role="img"
        aria-label={series.map((s) => `${s.name}: ${labels.map((l, i) => `${l} ${s.values[i]}`).join(", ")}`).join(". ")}>
        <defs><pattern id={id} width={6} height={6} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width={2.4} height={6} fill="rgba(255,255,255,.3)" /></pattern></defs>
        {Array.from({ length: ticks + 1 }, (_, t) => {
          const v = (max / ticks) * t, y = Y(v)
          return (
            <g key={t}>
              <line x1={x0} x2={x1} y1={y + 0.5} y2={y + 0.5} stroke="var(--color-bg-muted)" strokeDasharray="2 2" />
              <text x={16} y={y + 4} textAnchor="end" className="fill-(--color-text-muted) text-xs">{formatTick ? formatTick(v) : +v.toFixed(2)}</text>
            </g>
          )
        })}
        {labels.map((l, i) => (
          <text key={l + i} x={X(i)} y={170} textAnchor="middle" className={cn("text-xs", i === hi ? "fill-(--color-text-primary)" : "fill-(--color-text-muted)")}>{l}</text>
        ))}
        <line x1={hx + 0.5} x2={hx + 0.5} y1={top} y2={bottom + 1} stroke="var(--color-border-default)" strokeDasharray="1 1" />
        {kind === "bar"
          ? series.map((s, si) => {
              const t = toneOf(s.tone, si)
              return s.values.map((v, i) => {
                const x = X(i) - gw / 2 + si * (bw + 2) + 0.5, y = Y(v) + 0.5, h = Math.max(0, bottom - Y(v) - 0.5)
                const geo = { x, y: shown ? y : bottom, width: bw - 1, height: shown ? h : 0, rx: (bw - 1) / 2, style: { transition: "y 600ms ease-out, height 600ms ease-out", transitionDelay: `${i * 40}ms` } }
                return (
                  <g key={`${si}-${i}`} className={cn("transition-opacity", hover != null && i !== hi && "opacity-45")}>
                    <rect {...geo} fill={t.fill} stroke={t.edge} />
                    <rect {...geo} fill={`url(#${id})`} className="pointer-events-none" />
                  </g>
                )
              })
            })
          : series.map((s, si) => (
              <path key={s.name} d={s.values.map((v, i) => `${i ? "L" : "M"}${X(i).toFixed(2)} ${Y(v).toFixed(2)}`).join("")} fill="none" stroke={toneOf(s.tone, si).fill}
                strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={shown ? 0 : 1}
                style={{ transition: "stroke-dashoffset 900ms ease-out", transitionDelay: `${si * 120}ms` }} />
            ))}
        {kind === "line" && fv != null && (
          <g>
            <circle cx={hx} cy={hy} r={10} fill={ft.halo} />
            <circle cx={hx} cy={hy} r={4.5} fill="var(--color-bg-default)" stroke={ft.edge} strokeWidth={3} />
          </g>
        )}
        {labels.map((l, i) => (
          <rect key={`c${i}`} x={X(i) - cw / 2} y={0} width={cw} height={H} fill="transparent" onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)} />
        ))}
      </svg>
      {fv != null && (
        <div aria-live="polite" className="pointer-events-none absolute flex gap-2 rounded-full border border-(--color-border-default) bg-(--color-bg-default) px-2.5 py-[3px] text-xs leading-4 whitespace-nowrap shadow-[var(--shadow-100)] transition-[left,top] duration-200"
          style={{ left: `${((hx - 14 - pillW < 0 ? hx + 14 : hx - 14 - pillW) / W) * 100}%`, top: `${(Math.max(0, hy - 12) / H) * 100}%` }}>
          <span className="text-(--color-text-secondary)">{labels[hi]}</span>
          <b className="font-medium text-(--color-text-primary)">{format ? format(fv) : fv}</b>
        </div>
      )}
    </div>
  )
}

/** A titled card with a breakdown (total, split bar, rows), line, bar or pie chart. */
function Chart({ type = "breakdown", title, action, legend = true, className, style, ...rest }: ChartProps) {
  const { data, total, totalLabel, labels, series, max, ticks, highlight, focusSeries, format, formatTick, ...props } = rest
  const p = { data, total, totalLabel, labels, series, max, ticks, highlight, focusSeries, format, formatTick }
  const plot = type === "line" || type === "bar"
  return (
    <section data-slot="chart" aria-label={typeof title === "string" ? title : undefined}
      className={cn("isolate flex w-[360px] max-w-full flex-col overflow-clip rounded-(--radius-3xl) border border-(--color-border-subtle) bg-(--color-bg-subtle) font-sans shadow-[var(--shadow-100)]", className)}
      style={style} {...props}>
      {title && (
        <header className="relative z-[2] flex items-center gap-2 border-b border-(--color-border-subtle) bg-(--color-bg-default) px-5 py-3">
          <h3 className="m-0 min-w-0 flex-1 text-lg leading-[26px] font-medium text-(--color-text-secondary)">{title}</h3>
          {action}
        </header>
      )}
      <div className={cn("relative z-[1] -mx-px -mb-px flex flex-col rounded-b-(--radius-sm) border border-t-0 border-(--color-border-subtle) bg-(--color-bg-default) p-5", plot ? "gap-5" : "gap-3")}>
        {plot ? <Plot kind={type} {...p} /> : type === "pie" ? <Pie {...p} /> : <Breakdown {...p} />}
        {plot && legend && !!series?.length && (
          <ul className="m-0 flex list-none flex-wrap gap-5 p-0">
            {series.map((s, i) => (
              <li key={s.name} className="flex items-center gap-1.5 text-sm leading-5 text-(--color-text-secondary)"><Dot tone={toneOf(s.tone, i)} size={8} />{s.name}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export { Chart }
export type { ChartProps }
