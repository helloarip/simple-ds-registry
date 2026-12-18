import * as React from "react"

import { cn } from "@/lib/utils"

type BadgeProps = Omit<React.ComponentProps<"span">, "children"> & {
  /** The number; hidden at 0 unless showZero. */
  count?: number | string
  /** Above it shows "99+". Default 99. */
  max?: number
  /** A small dot instead of a number. */
  dot?: boolean
  showZero?: boolean
  tone?: "negative" | "brand" | "neutral"
  /** Wrap an icon button or avatar to pin the badge to its top-right corner. */
  children?: React.ReactNode
  /** circle moves the pinned badge in for round children. */
  shape?: "square" | "circle"
}

const tones = {
  negative: "bg-(--color-border-negative-strong) text-white",
  brand: "bg-(--color-bg-brand) text-(--color-text-inverse)",
  neutral: "bg-(--color-bg-neutral-subtle) text-(--color-text-secondary)",
}

/** A count or dot: 18px pill, 12px Medium tabular numbers. */
function Badge({ className, count, max = 99, dot = false, showZero = false, tone = "negative", shape = "square", children, ...props }: BadgeProps) {
  const n = typeof count === "number" ? count : Number(count)
  const hidden = !dot && (count == null || (!showZero && n === 0))
  const text = typeof count === "number" && count > max ? `${max}+` : count
  const badge = hidden ? null : (
    <span
      data-slot="badge"
      role={children ? "status" : undefined}
      className={cn(
        "box-border inline-flex items-center justify-center rounded-full font-sans text-xs leading-4 font-medium tabular-nums",
        dot ? "size-2" : "h-[18px] min-w-[18px] px-[5px]",
        tones[tone],
        children && "absolute shadow-[0_0_0_2px_var(--color-bg-default)]",
        children && (dot ? (shape === "circle" ? "top-0.5 right-0.5" : "top-0 right-0") : shape === "circle" ? "-top-0.5 -right-0.5" : "-top-1 -right-1.5"),
        !children && className
      )}
      {...(children ? {} : props)}
    >
      {!dot && text}
    </span>
  )
  if (!children) return badge
  return (
    <span className={cn("relative inline-flex", className)} {...props}>
      {children}
      {badge}
    </span>
  )
}

export { Badge }
export type { BadgeProps }
